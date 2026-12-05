import BaseComponent from './bootstrap/base-component'
import EventHandler from './bootstrap/dom/event-handler'
import { registerPlugin } from './bootstrap/util/component-functions'
import type { ElementSelector } from './bootstrap/types'

type ComponentConfig = {
  max: number
  template: string
}

type ComponentConfigInput = Partial<ComponentConfig> & Record<string, unknown>

const NAME = 'char-counter'
const EVENT_KEY = `.bs.${NAME}`
const EVENT_LIMIT = `limit${EVENT_KEY}`
const CLASS_NAME_OVER = 'is-over'
const SELECTOR_DATA_TOGGLE = `[data-bs-toggle="${NAME}"], [data-tblr-toggle="${NAME}"]`

const Default: ComponentConfig = {
  max: 100,
  template: '{count} / {max}',
}

const DefaultType: Record<keyof ComponentConfig, string> = {
  max: 'number',
  template: 'string',
}

class CharCounter extends BaseComponent {
  declare _element: HTMLInputElement
  declare _config: ComponentConfig
  _output: HTMLElement | null = null

  constructor(element: ElementSelector, config?: ComponentConfigInput) {
    super(element, config)

    if (!this._element) {
      return
    }

    this._output = document.createElement('div')
    this._output.className = 'char-counter'
    this._element.after(this._output)

    this._element.addEventListener('input', () => this.update())
    this.update()
  }

  static get Default(): ComponentConfig {
    return Default
  }

  static get DefaultType(): Record<keyof ComponentConfig, string> {
    return DefaultType
  }

  static get NAME(): string {
    return NAME
  }

  update(): void {
    const count = this._element.value.length
    const over = count >= this._config.max

    this._output!.innerHTML = this._config.template.replace('{count}', String(count)).replace('{max}', String(this._config.max))
    this._output!.classList.toggle(CLASS_NAME_OVER, over)

    if (over) {
      EventHandler.trigger(this._element, EVENT_LIMIT)
    }
  }
}

registerPlugin(CharCounter, { selector: SELECTOR_DATA_TOGGLE })

export default CharCounter
