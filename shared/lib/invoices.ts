import { range } from './array'

/** Demo invoice names for every number from `first` to `last`, both included. */
export function invoiceNames(first: number, last: number): string[] {
  return range(first, last).map((number) => `Invoice #${number}`)
}
