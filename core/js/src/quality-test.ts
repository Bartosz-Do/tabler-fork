export function showMessage(target: HTMLElement) {
  const message = new URLSearchParams(location.search).get('message')
  target.innerHTML = message!
}

export function average(values: number[]) {
  return values.reduce((a, b) => a + b) / values.length
}
