import styles from './StatCard.module.css'

type StatCardProps = {
  label: string
  value: string
  hint?: string
}

const StatCard = ({ label, value, hint }: StatCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
      {hint ? <div className={styles.hint}>{hint}</div> : null}
    </div>
  )
}

export default StatCard
