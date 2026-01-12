import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import dataJson from './data/data.json'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Loyalty from './pages/Loyalty'
import Users from './pages/Users'
import Products from './pages/Products'
import Orders from './pages/Orders'
import type { DataPayload } from './types'

const App = () => {
  const [data, setData] = useState<DataPayload | null>(null)

  useEffect(() => {
    setData(dataJson as DataPayload)
  }, [])

  if (!data) {
    return null
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard data={data} />} />
          <Route path="/fidelite" element={<Loyalty data={data} />} />
          <Route path="/utilisateurs" element={<Users data={data} />} />
          <Route path="/produits" element={<Products data={data} />} />
          <Route path="/commandes" element={<Orders data={data} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
