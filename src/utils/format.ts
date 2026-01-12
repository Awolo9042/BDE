export const formatCurrency = (value: number) => {
  if (Number.isNaN(Number(value))) {
    return '-'
  }
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 2
  }).format(value)
}

export const formatNumber = (value: number) => {
  if (Number.isNaN(Number(value))) {
    return '-'
  }
  return new Intl.NumberFormat('fr-FR').format(value)
}

export const formatDate = (value: string) => {
  if (!value) {
    return '-'
  }
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date)
}
