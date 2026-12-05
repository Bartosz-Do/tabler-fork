import { describe, expect, it } from 'vitest'
import { pageCount, pageItems } from './paginate'

describe('pageCount', () => {
  it('counts full pages', () => {
    expect(pageCount(20, 10)).toBe(2)
  })
})

describe('pageItems', () => {
  it('returns nothing for an empty list', () => {
    expect(pageItems([], 1, 10)).toEqual([])
  })
})
