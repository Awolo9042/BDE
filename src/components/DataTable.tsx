import { useMemo, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import styles from './DataTable.module.css'

type Column<T> = {
  key: string
  label: string
  render?: (row: T) => ReactNode
}

type FilterOption = {
  value: string
  label: string
}

type Filter<T> = {
  id: string
  label: string
  options: FilterOption[]
  predicate: (row: T, value: string) => boolean
  defaultValue?: string
}

type DataTableProps<T> = {
  title: string
  data: T[]
  columns: Column<T>[]
  searchKeys?: string[]
  searchPlaceholder?: string
  filters?: Filter<T>[]
  pageSize?: number
  rowKey?: string | ((row: T) => string | number)
}

const DataTable = <T,>({
  title,
  data,
  columns,
  searchKeys = [],
  searchPlaceholder = 'Rechercher...',
  filters = [],
  pageSize = 6,
  rowKey = 'id'
}: DataTableProps<T>) => {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>(
    () => {
      const initial: Record<string, string> = {}
      filters.forEach((filter) => {
        initial[filter.id] = filter.defaultValue ?? 'all'
      })
      return initial
    }
  )

  const filterValues = filters.map((filter) => activeFilters[filter.id])

  useEffect(() => {
    setPage(1)
  }, [query, ...filterValues])

  const filtered = useMemo(() => {
    const loweredQuery = query.trim().toLowerCase()

    return data.filter((row) => {
      const matchesQuery = loweredQuery
        ? searchKeys.some((key) =>
            String((row as Record<string, unknown>)[key] ?? '')
              .toLowerCase()
              .includes(loweredQuery)
          )
        : true

      const matchesFilters = filters.every((filter) => {
        const value = activeFilters[filter.id]
        if (value === 'all') {
          return true
        }
        return filter.predicate(row, value)
      })

      return matchesQuery && matchesFilters
    })
  }, [data, filters, activeFilters, query, searchKeys])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const pageStart = (page - 1) * pageSize
  const paginated = filtered.slice(pageStart, pageStart + pageSize)

  const handleFilterChange = (id: string, value: string) => {
    setActiveFilters((prev) => ({
      ...prev,
      [id]: value
    }))
  }

  return (
    <section className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{title}</h2>
          <div className={styles.count}>{filtered.length} resultats</div>
        </div>
        <div className={styles.controls}>
          <input
            className={styles.search}
            type="search"
            placeholder={searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {filters.map((filter) => (
            <label key={filter.id} className={styles.filter}>
              <span>{filter.label}</span>
              <select
                value={activeFilters[filter.id]}
                onChange={(event) =>
                  handleFilterChange(filter.id, event.target.value)
                }
              >
                <option value="all">Tous</option>
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((row, index) => {
              const key =
                typeof rowKey === 'function'
                  ? rowKey(row)
                  : (row as Record<string, unknown>)[rowKey] ?? index
              return (
                <tr key={String(key)}>
                  {columns.map((column) => (
                    <td key={column.key}>
                      {column.render
                        ? column.render(row)
                        : String(
                            (row as Record<string, unknown>)[column.key] ?? ''
                          )}
                    </td>
                  ))}
                </tr>
              )
            })}
            {!paginated.length ? (
              <tr>
                <td colSpan={columns.length} className={styles.empty}>
                  Aucun resultat a afficher.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div className={styles.pagination}>
        <button
          type="button"
          onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          disabled={page === 1}
        >
          Precedent
        </button>
        <div className={styles.pages}>
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
            (pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={pageNumber === page ? styles.active : ''}
              >
                {pageNumber}
              </button>
            )
          )}
        </div>
        <button
          type="button"
          onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          disabled={page === totalPages}
        >
          Suivant
        </button>
      </div>
    </section>
  )
}

export default DataTable
