import styles from './LoyaltyStamp.module.css'

type LoyaltyStampProps = {
  index: number
  filled: boolean
}

const LoyaltyStamp = ({ index, filled }: LoyaltyStampProps) => {
  return (
    <div className={[styles.stamp, filled ? styles.filled : ''].join(' ')}>
      <span>{index + 1}</span>
    </div>
  )
}

export default LoyaltyStamp
