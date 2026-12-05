import { describe, expect, it } from 'vitest'
import { pageCount, pageItems } from './paginate'

describe('pageCount', () => {
  it('counts full pages', () => {
    expect(pageCount(20, 10)).toBe(2)
  })

  it('counts a partial last page', () => {
    expect(pageCount(21, 10)).toBe(3)
  })

  it('needs no pages for no items', () => {
    expect(pageCount(0, 10)).toBe(0)
  })

  it('throws on an invalid total or page size', () => {
    expect(() => pageCount(-1, 10)).toThrow('total')
    expect(() => pageCount(10, 0)).toThrow('perPage')
    expect(() => pageCount(10, 1.5)).toThrow('perPage')
  })
})

describe('pageItems', () => {
  const items = [1, 2, 3, 4, 5]

  it('starts with the first items on page 1', () => {
    expect(pageItems(items, 1, 2)).toEqual([1, 2])
  })

  it('returns a partial last page', () => {
    expect(pageItems(items, 3, 2)).toEqual([5])
  })

  it('returns nothing past the last page', () => {
    expect(pageItems(items, 4, 2)).toEqual([])
  })

  it('returns nothing for an empty list', () => {
    expect(pageItems([], 1, 10)).toEqual([])
  })

  it('throws on an invalid page or page size', () => {
    expect(() => pageItems(items, 0, 2)).toThrow('page')
    expect(() => pageItems(items, -1, 2)).toThrow('page')
    expect(() => pageItems(items, 1, 0)).toThrow('perPage')
  })
})
