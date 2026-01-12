import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import DataTable from '../components/DataTable'
import { formatCurrency, formatDate } from '../utils/format'
import styles from './Orders.module.css'
import type { DataPayload } from '../types'

type OrdersProps = {
  data: DataPayload
}

type OrderRow = {
  id: number | string
  userId: number
  userName: string
  date: string
  modePaiement: string
  itemsLabel: string
  total: string
}

const Orders = ({ data }: OrdersProps) => {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const isAdmin = searchParams.has('admin')
  const selectedUserId = searchParams.get('userId')

  const userById = useMemo(
    () => Object.fromEntries(data.utilisateurs.map((user) => [user.id, user])),
    [data.utilisateurs]
  )
  const productById = useMemo(
    () => Object.fromEntries(data.produits.map((p) => [p.id, p])),
    [data.produits]
  )

  const rows: OrderRow[] = data.commandes.map((commande) => {
    const itemsLabel = commande.items
      .map((item) => {
        const name = productById[item.produitId as keyof typeof productById]?.nom
        return `${name ?? 'Produit'} x${item.quantite}`
      })
      .join(', ')

    return {
      id: commande.id,
      userId: commande.userId,
      userName: userById[commande.userId as keyof typeof userById]?.nomComplet ??
        'Inconnu',
      date: formatDate(commande.date),
      modePaiement: commande.modePaiement,
      itemsLabel,
      total: formatCurrency(commande.total)
    }
  })

  const userOptions = data.utilisateurs.map((user) => ({
    value: String(user.id),
    label: user.nomComplet
  }))

  const paymentOptions = Array.from(
    new Set(data.commandes.map((commande) => commande.modePaiement))
  ).map((mode) => ({ value: mode, label: mode }))

  const columns = [
    { key: 'userName', label: 'Etudiant' },
    { key: 'date', label: 'Date' },
    { key: 'modePaiement', label: 'Paiement' },
    { key: 'itemsLabel', label: 'Articles' },
    { key: 'total', label: 'Total' }
  ]

  const filters = [
    {
      id: 'mode',
      label: 'Paiement',
      options: paymentOptions,
      predicate: (row: OrderRow, value: string) => row.modePaiement === value
    }
  ]
  if (isAdmin) {
    filters.unshift({
      id: 'user',
      label: 'Etudiant',
      options: userOptions,
      predicate: (row: OrderRow, value: string) =>
        row.userId.toString() === value
    })
  }

  const mockRows: OrderRow[] = [
    {
      id: 'demo-1',
      userId: 0,
      userName: 'Moi',
      date: formatDate('2025-03-12'),
      modePaiement: 'Carte bancaire',
      itemsLabel: `${productById[7]?.nom ?? 'Produit'} x1, ${
        productById[11]?.nom ?? 'Produit'
      } x2`,
      total: formatCurrency(2.0)
    },
    {
      id: 'demo-2',
      userId: 0,
      userName: 'Moi',
      date: formatDate('2025-03-08'),
      modePaiement: 'HelloAsso',
      itemsLabel: `${productById[15]?.nom ?? 'Produit'} x1`,
      total: formatCurrency(1.0)
    },
    {
      id: 'demo-3',
      userId: 0,
      userName: 'Moi',
      date: formatDate('2025-03-02'),
      modePaiement: 'Especes',
      itemsLabel: `${productById[3]?.nom ?? 'Produit'} x2`,
      total: formatCurrency(1.6)
    }
  ]

  const visibleRows = (() => {
    if (!isAdmin) {
      return mockRows
    }
    if (!selectedUserId) {
      return rows
    }
    const userIdToShow = Number(selectedUserId)
    if (!userIdToShow) {
      return rows
    }
    return rows.filter((row) => row.userId === userIdToShow)
  })()

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h2>Historique des commandes</h2>
        <p>Qui a achete quoi, et quand</p>
      </div>
      <DataTable
        title="Commandes"
        data={visibleRows}
        columns={columns}
        searchKeys={['userName', 'itemsLabel', 'modePaiement']}
        searchPlaceholder="Rechercher une commande"
        filters={filters}
        pageSize={6}
      />
    </div>
  )
}

export default Orders
