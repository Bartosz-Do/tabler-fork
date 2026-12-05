function requireInteger(name: string, value: number, min: number): void {
  if (!Number.isInteger(value) || value < min) {
    throw new Error(`Expected ${name} to be an integer of at least ${min}, got ${value}`)
  }
}

/** Number of pages needed to show `total` items, `perPage` at a time. */
export function pageCount(total: number, perPage: number): number {
  requireInteger('total', total, 0)
  requireInteger('perPage', perPage, 1)
  return Math.ceil(total / perPage)
}

/** Items shown on `page`. Pages are numbered from 1. */
export function pageItems<T>(items: readonly T[], page: number, perPage: number): T[] {
  requireInteger('page', page, 1)
  requireInteger('perPage', perPage, 1)
  const start = (page - 1) * perPage
  return items.slice(start, start + perPage)
}
