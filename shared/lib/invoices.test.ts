import { describe, expect, it } from 'vitest'
import { invoiceNames } from './invoices'

describe('invoiceNames', () => {
  it('names every invoice in the range', () => {
    expect(invoiceNames(1001, 1003)).toEqual(['Invoice #1001', 'Invoice #1002', 'Invoice #1003'])
  })

  it('returns nothing when the range is empty', () => {
    expect(invoiceNames(2, 1)).toEqual([])
  })
})
