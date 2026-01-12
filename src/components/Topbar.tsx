import styles from './Topbar.module.css'

type TopbarProps = {
  title: string
}

const Topbar = ({ title }: TopbarProps) => {
  return (
    <header className={styles.topbar}>
      <div>
        <div className={styles.kicker}>BDE SUPINFO</div>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.badges}>
        <span className={styles.badge}>Refonte 2025</span>
        <span className={styles.badgeAlt}>Cafe & snacks</span>
      </div>
    </header>
  )
}

export default Topbar
