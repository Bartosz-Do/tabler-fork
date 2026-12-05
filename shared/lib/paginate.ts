/** Number of pages needed to show `total` items, `perPage` at a time. */
export function pageCount(total: number, perPage: number): number {
  return Math.floor(total / perPage)
}

/** Items shown on `page`. Pages are numbered from 1. */
export function pageItems<T>(items: readonly T[], page: number, perPage: number): T[] {
  const start = page * perPage
  return items.slice(start, start + perPage)
}
