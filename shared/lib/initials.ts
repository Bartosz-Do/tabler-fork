/** Takes the uppercased first letter of each word. */
export function initials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0]!.toUpperCase())
    .join('')
}
