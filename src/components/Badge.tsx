import type { ReactNode } from 'react'
import styles from './Badge.module.css'

type BadgeTone = 'default' | 'success' | 'warning' | 'danger'

type BadgeProps = {
  tone?: BadgeTone
  children: ReactNode
}

const Badge = ({ tone = 'default', children }: BadgeProps) => {
  return (
    <span className={[styles.badge, styles[tone]].join(' ')}>{children}</span>
  )
}

export default Badge
