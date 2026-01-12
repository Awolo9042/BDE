import { useMemo, useState } from 'react'
import LoyaltyStamp from '../components/LoyaltyStamp'
import { formatCurrency } from '../utils/format'
import styles from './Loyalty.module.css'
import type { DataPayload } from '../types'

type LoyaltyProps = {
  data: DataPayload
}

const Loyalty = ({ data }: LoyaltyProps) => {
  const { utilisateurs, carteFidelite, produits } = data
  const [selectedUserId, setSelectedUserId] = useState<number>(
    utilisateurs[0]?.id ?? 0
  )

  const selectedUser = useMemo(
    () => utilisateurs.find((user) => user.id === Number(selectedUserId)),
    [selectedUserId, utilisateurs]
  )

  const stamps = Math.min(selectedUser?.points ?? 0, carteFidelite.nombreTampons)
  const availableProducts = produits.filter((produit) => produit.actif)

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <div className={styles.kicker}>Programme fidelite</div>
          <h2 className={styles.title}>Carte de fidelite digitale</h2>
          <p className={styles.subtitle}>{carteFidelite.recompense}</p>
        </div>
        <div className={styles.controls}>
          <label>
            Etudiant suivi
            <select
              value={selectedUserId}
              onChange={(event) => setSelectedUserId(Number(event.target.value))}
            >
              {utilisateurs.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.nomComplet}
                </option>
              ))}
            </select>
          </label>
          <div className={styles.progress}>
            {stamps}/{carteFidelite.nombreTampons} tampons
          </div>
        </div>
      </section>

      <section className={styles.stamps}>
        {Array.from({ length: carteFidelite.nombreTampons }, (_, index) => (
          <LoyaltyStamp key={index} index={index} filled={index < stamps} />
        ))}
      </section>

      <section className={styles.shop}>
        <div className={styles.shopHeader}>
          <h3>Boutique snack</h3>
          <p>Produits actifs disponibles</p>
        </div>
        <div className={styles.productGrid}>
          {availableProducts.map((produit) => (
            <div key={produit.id} className={styles.productCard}>
              <div>
                <div className={styles.productName}>{produit.nom}</div>
                <div className={styles.productPrice}>
                  {formatCurrency(produit.prix)}
                </div>
              </div>
              <button type="button">Ajouter au panier</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Loyalty
