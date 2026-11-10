export async function sha256(message: string): Promise<string> {
  const enc = new TextEncoder().encode(message)
  const buf = await crypto.subtle.digest('SHA-256', enc)
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function genId(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`
}

export function receiptCode(): string {
  const part = () => Math.random().toString(36).slice(2, 6).toUpperCase()
  return `TV-${new Date().getFullYear() + 1}-${part()}-${part()}-${part()}`
}
