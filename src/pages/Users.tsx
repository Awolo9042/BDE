import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import Badge from '../components/Badge'
import DataTable from '../components/DataTable'
import styles from './Users.module.css'
import type { DataPayload, Utilisateur } from '../types'

type UsersProps = {
  data: DataPayload
}

const Users = ({ data }: UsersProps) => {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const isAdmin = searchParams.has('admin')
  const promos = useMemo(
    () => Array.from(new Set(data.utilisateurs.map((user) => user.promo))),
    [data.utilisateurs]
  )

  const columns = [
    { key: 'nomComplet', label: 'Nom' },
    { key: 'email', label: 'Email' },
    { key: 'promo', label: 'Promo' },
    { key: 'codeAdherent', label: 'Code adherent' },
    { key: 'points', label: 'Points' },
    {
      key: 'role',
      label: 'Role',
      render: (row: Utilisateur) => (
        <Badge tone={row.estAdmin ? 'warning' : 'default'}>
          {row.estAdmin ? 'Admin' : 'Adherent'}
        </Badge>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className={styles.actions}>
          <button type="button">Editer</button>
          <button type="button">Commander</button>
          {isAdmin ? <button type="button">Supprimer</button> : null}
        </div>
      )
    }
  ]

  const filters = [
    {
      id: 'promo',
      label: 'Promo',
      options: promos.map((promo) => ({ value: promo, label: promo })),
      predicate: (row: Utilisateur, value: string) => row.promo === value
    },
    {
      id: 'role',
      label: 'Role',
      options: [
        { value: 'admin', label: 'Admin' },
        { value: 'adherent', label: 'Adherent' }
      ],
      predicate: (row: Utilisateur, value: string) =>
        value === 'admin' ? row.estAdmin : !row.estAdmin
    }
  ]

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div>
          <h2>Liste des utilisateurs</h2>
          <p>Gestion du reseau adherents</p>
        </div>
        <div className={styles.rolePill}>
          Vue {isAdmin ? 'admin' : 'user'}
          <span className={styles.roleHint}>
            {isAdmin ? '?admin' : '?user'}
          </span>
        </div>
      </div>
      {isAdmin ? (
        <DataTable
          title="Utilisateurs"
          data={data.utilisateurs}
          columns={columns}
          searchKeys={['nomComplet', 'email', 'codeAdherent']}
          searchPlaceholder="Rechercher un utilisateur"
          filters={filters}
          pageSize={5}
        />
      ) : (
        <div className={styles.restricted}>
          Acces reserve aux administrateurs.
        </div>
      )}
    </div>
  )
}

export default Users
