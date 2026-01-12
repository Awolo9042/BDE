import { NavLink, useLocation } from 'react-router-dom'
import styles from './Sidebar.module.css'

type NavItem = {
  to: string
  label: string
  adminOnly?: boolean
}

const navItems: NavItem[] = [
  { to: '/', label: 'Dashboard' },
  { to: '/fidelite', label: 'Carte Fidelite' },
  { to: '/utilisateurs', label: 'Utilisateurs', adminOnly: true },
  { to: '/produits', label: 'Produits' },
  { to: '/commandes', label: 'Commandes' }
]

const Sidebar = () => {
  const location = useLocation()
  const search = location.search || ''
  const searchParams = new URLSearchParams(search)
  const isAdmin = searchParams.has('admin')

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.brandMark}>BDE</div>
        <div>
          <div className={styles.brandTitle}>SUPINFO CAEN</div>
          <div className={styles.brandSubtitle}>Loyalty & snack ops</div>
        </div>
      </div>
      <nav className={styles.nav}>
        {navItems
          .filter((item) => !item.adminOnly || isAdmin)
          .map((item) => (
            <NavLink
              key={item.to}
              to={`${item.to}${search}`}
              end
              className={({ isActive }) =>
                [styles.link, isActive ? styles.active : ''].join(' ')
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
      </nav>
      <div className={styles.footer}>
        <div className={styles.footerTitle}>Status</div>
        <div className={styles.footerValue}>Systeme en ligne</div>
      </div>
    </aside>
  )
}

export default Sidebar
