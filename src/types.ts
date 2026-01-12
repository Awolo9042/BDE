export type Produit = {
  id: number
  nom: string
  prix: number
  actif: boolean
}

export type Utilisateur = {
  id: number
  nomComplet: string
  email: string
  promo: string
  codeAdherent: string
  points: number
  estAdmin: boolean
}

export type Statistiques = {
  totalVentes: number
  totalDepense: number
  benefice: number
  nombreClients: number
  nombreCommandes: number
  nombreProduits: number
  produitPlusVendu: {
    nom: string
    quantite: number
  }
  heureMoyenneCommande: string
  moyenneEurosParCommande: number
  meilleurePromo: string
}

export type RepartitionPaiement = {
  type: string
  pourcentage: number
}

export type VenteParMois = {
  mois: string
  montant: number
}

export type CarteFidelite = {
  nombreTampons: number
  recompense: string
}

export type TopClientCommandes = {
  nom: string
  nombreCommandes: number
}

export type TopClientProduits = {
  nom: string
  nombreProduits: number
}

export type TopClients = {
  parCommandes: TopClientCommandes[]
  parProduits: TopClientProduits[]
}

export type CommandeItem = {
  produitId: number
  quantite: number
  prixUnitaire: number
}

export type Commande = {
  id: number
  userId: number
  date: string
  modePaiement: string
  items: CommandeItem[]
  total: number
}

export type DataPayload = {
  statistiques: Statistiques
  repartitionPaiements: RepartitionPaiement[]
  ventesParMois: VenteParMois[]
  utilisateurs: Utilisateur[]
  produits: Produit[]
  carteFidelite: CarteFidelite
  topClients: TopClients
  commandes: Commande[]
}
