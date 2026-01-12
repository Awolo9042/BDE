import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import styles from './Layout.module.css'

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/fidelite': 'Carte Fidelite',
  '/utilisateurs': 'Utilisateurs',
  '/produits': 'Produits',
  '/commandes': 'Historique des commandes'
}

type LayoutProps = {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation()
  const title = pageTitles[location.pathname] || 'Portail'

  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.content}>
        <Topbar title={title} />
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  )
}

export default Layout
