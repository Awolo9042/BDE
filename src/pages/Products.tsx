import { useLocation } from 'react-router-dom'
import Badge from '../components/Badge'
import DataTable from '../components/DataTable'
import { formatCurrency } from '../utils/format'
import styles from './Products.module.css'
import type { DataPayload, Produit } from '../types'

type ProductsProps = {
  data: DataPayload
}

const Products = ({ data }: ProductsProps) => {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const isAdmin = searchParams.has('admin')

  const baseColumns = [
    { key: 'nom', label: 'Nom' },
    {
      key: 'prix',
      label: 'Prix',
      render: (row: Produit) => formatCurrency(row.prix)
    },
    {
      key: 'statut',
      label: 'Statut',
      render: (row: Produit) => (
        <Badge tone={row.actif ? 'success' : 'danger'}>
          {row.actif ? 'Actif' : 'Inactif'}
        </Badge>
      )
    }
  ]
  const adminColumns = [
    ...baseColumns,
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className={styles.actions}>
          <button type="button">Editer</button>
          <button type="button">Supprimer</button>
        </div>
      )
    }
  ]

  const filters = [
    {
      id: 'statut',
      label: 'Statut',
      options: [
        { value: 'actif', label: 'Actif' },
        { value: 'inactif', label: 'Inactif' }
      ],
      predicate: (row: Produit, value: string) =>
        value === 'actif' ? row.actif : !row.actif
    }
  ]

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h2>Catalogue des produits</h2>
        <p>Gestion des snacks et boissons</p>
      </div>
      <DataTable
        title="Produits"
        data={data.produits}
        columns={isAdmin ? adminColumns : baseColumns}
        searchKeys={['nom']}
        searchPlaceholder="Rechercher un produit"
        filters={filters}
        pageSize={7}
      />
    </div>
  )
}

export default Products
