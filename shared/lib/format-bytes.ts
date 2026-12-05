const UNITS = ['B', 'KB', 'MB', 'GB']

export function formatBytes(bytes: number, decimals = 1): string {
  const index = Math.floor(Math.log(bytes) / Math.log(1024))

  return `${(bytes / 1024 ** index).toFixed(decimals)} ${UNITS[index]}`
}
