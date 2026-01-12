import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'
import StatCard from '../components/StatCard'
import { formatCurrency, formatNumber } from '../utils/format'
import styles from './Dashboard.module.css'
import type { DataPayload } from '../types'

const pieColors = ['#e8ff4a', '#ff5ea8', '#ffb347']

type DashboardProps = {
  data: DataPayload
}

type TopProduct = {
  id: number
  nom: string
  quantite: number
}

const Dashboard = ({ data }: DashboardProps) => {
  const { statistiques, repartitionPaiements, ventesParMois, produits, commandes } =
    data

  const productById = Object.fromEntries(
    produits.map((produit) => [produit.id, produit])
  )

  const topProducts = Object.values(
    commandes.reduce<Record<number, { id: number; quantite: number }>>(
      (acc, commande) => {
        commande.items.forEach((item) => {
          if (!acc[item.produitId]) {
            acc[item.produitId] = { id: item.produitId, quantite: 0 }
          }
          acc[item.produitId].quantite += item.quantite
        })
        return acc
      },
      {}
    )
  )
    .map((item) => ({
      ...item,
      nom: productById[item.id]?.nom ?? 'Produit'
    }))
    .sort((a, b) => b.quantite - a.quantite)
    .slice(0, 5) as TopProduct[]

  return (
    <div className={styles.page}>
      <section className={styles.statsGrid}>
        <StatCard
          label="Total ventes"
          value={formatCurrency(statistiques.totalVentes)}
          hint={`Objectif mensuel: ${formatCurrency(1400)}`}
        />
        <StatCard
          label="Benefice"
          value={formatCurrency(statistiques.benefice)}
          hint={`Depense: ${formatCurrency(statistiques.totalDepense)}`}
        />
        <StatCard
          label="Clients actifs"
          value={formatNumber(statistiques.nombreClients)}
          hint={`Top promo: ${statistiques.meilleurePromo}`}
        />
        <StatCard
          label="Commandes"
          value={formatNumber(statistiques.nombreCommandes)}
          hint={`Moyenne ${formatCurrency(statistiques.moyenneEurosParCommande)} / cmd`}
        />
        <StatCard
          label="Produits"
          value={formatNumber(statistiques.nombreProduits)}
          hint={`Hit: ${statistiques.produitPlusVendu.nom}`}
        />
        <StatCard
          label="Pic de commandes"
          value={statistiques.heureMoyenneCommande}
          hint="Heure moyenne"
        />
      </section>

      <section className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h2>Repartition des paiements</h2>
            <p>Sur les 6 derniers mois</p>
          </div>
          <div className={styles.chartBody}>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={repartitionPaiements}
                  dataKey="pourcentage"
                  nameKey="type"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={4}
                >
                  {repartitionPaiements.map((entry, index) => (
                    <Cell
                      key={entry.type}
                      fill={pieColors[index % pieColors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `${value}%`}
                  contentStyle={{
                    background: '#121318',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '10px',
                    color: '#f5f7fb'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className={styles.legend}>
              {repartitionPaiements.map((entry, index) => (
                <div key={entry.type} className={styles.legendItem}>
                  <span
                    className={styles.legendDot}
                    style={{ background: pieColors[index % pieColors.length] }}
                  />
                  <span>{entry.type}</span>
                  <span className={styles.legendValue}>{entry.pourcentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h2>Ventes par mois</h2>
            <p>Evolution recente</p>
          </div>
          <div className={styles.chartBody}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={ventesParMois} barSize={32}>
                <XAxis dataKey="mois" stroke="#8a93a3" />
                <YAxis stroke="#8a93a3" tickFormatter={(value) => `${value}€`} />
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                  contentStyle={{
                    background: '#121318',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '10px',
                    color: '#f5f7fb'
                  }}
                />
                <Bar dataKey="montant" fill="#e8ff4a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className={styles.bottomGrid}>
        <div className={styles.tableCard}>
          <div className={styles.chartHeader}>
            <h2>Produits les plus vendus</h2>
            <p>Top 5 sur la periode</p>
          </div>
          <table className={styles.simpleTable}>
            <thead>
              <tr>
                <th>Produit</th>
                <th>Quantite</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((produit) => (
                <tr key={produit.id}>
                  <td>{produit.nom}</td>
                  <td>{produit.quantite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.tableCard}>
          <div className={styles.chartHeader}>
            <h2>Top 10 clients</h2>
            <p>Classement rapide</p>
          </div>
          <div className={styles.dualList}>
            <div>
              <h3>Par commandes</h3>
              <ul>
                {data.topClients.parCommandes.map((client) => (
                  <li key={client.nom}>
                    <span>{client.nom}</span>
                    <span>{client.nombreCommandes}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Par produits</h3>
              <ul>
                {data.topClients.parProduits.map((client) => (
                  <li key={client.nom}>
                    <span>{client.nom}</span>
                    <span>{client.nombreProduits}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
