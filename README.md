# Portail BDE SUPINFO - Refonte React

Refonte complete du portail de fidelite et ventes snacks du BDE SUPINFO Caen.
Design sombre et futuriste, interface moderne et responsive.

## Stack

- React + Vite (TypeScript)
- React Router
- Recharts
- CSS Modules

## Lancer le projet

```bash
npm install
npm run dev
```

## Navigation & roles (URL)

Le role est defini par l'URL et doit rester dans toutes les pages.

- Vue admin: ajouter `?admin`
- Vue user: ajouter `?user`

Exemples:

- `/?admin`
- `/produits?user`
- `/commandes?admin`

### Comportement selon le role

- Utilisateurs: visible uniquement en `?admin`.
- Produits: `?admin` voit les actions, `?user` voit uniquement nom/prix/statut.
- Commandes: `?admin` voit tout, `?user` voit un historique fictif.

Filtres admin sur commandes:

- `?admin&userId=5` pour filtrer sur un etudiant.

## Fonctionnalites

- Dashboard statistiques (cards, camembert paiements, ventes par mois, top produits, top clients)
- Carte fidelite avec selection d'etudiant et progression des tampons
- Listes utilisateurs, produits, commandes avec recherche, filtres et pagination
- Design responsive (mobile, tablette, desktop)

## Donnees

Les donnees proviennent du fichier `src/data/data.json`.
