import BaseComponent from './bootstrap/base-component'
import { registerPlugin } from './bootstrap/util/component-functions'
import type { ElementSelector } from './bootstrap/types'

const NAME = 'link-preview'
const SELECTOR_DATA_TOGGLE = `[data-bs-toggle="${NAME}"], [data-tblr-toggle="${NAME}"]`

class LinkPreview extends BaseComponent {
  declare _element: HTMLAnchorElement
  _card: HTMLElement | null = null

  constructor(element: ElementSelector) {
    super(element)

    if (!this._element) {
      return
    }

    this._element.addEventListener('mouseenter', () => void this.show())
  }

  static get NAME(): string {
    return NAME
  }

  async show(): Promise<void> {
    let data: { title: string; description: string }

    try {
      const response = await fetch(`/api/preview?url=${encodeURIComponent(this._element.href)}`)
      if (!response.ok) {
        return
      }

      data = (await response.json()) as { title: string; description: string }
    } catch {
      return
    }

    this._card = document.createElement('div')
    this._card.className = 'link-preview'
    this._card.append(Object.assign(document.createElement('strong'), { textContent: data.title }), Object.assign(document.createElement('p'), { textContent: data.description }))
    this._element.after(this._card)
  }
}

registerPlugin(LinkPreview, { selector: SELECTOR_DATA_TOGGLE })

export default LinkPreview
