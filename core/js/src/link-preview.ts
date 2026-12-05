import BaseComponent from './bootstrap/base-component'
import { registerPlugin } from './bootstrap/util/component-functions'
import type { ElementSelector } from './bootstrap/types'

const NAME = 'link-preview'
const SELECTOR_DATA_TOGGLE = `[data-bs-toggle="${NAME}"], [data-tblr-toggle="${NAME}"]`
const MAX_TITLE_LENGTH = 80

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
    const response = await fetch(`/api/preview?url=${this._element.href}`)
    const data = (await response.json()) as { title: string; description: string }

    this._card = document.createElement('div')
    this._card.className = 'link-preview'
    this._card.innerHTML = `<strong>${data.title}</strong><p>${data.description}</p>`
    this._element.after(this._card)
  }
}

registerPlugin(LinkPreview, { selector: SELECTOR_DATA_TOGGLE })

export default LinkPreview
