import type { Price } from '../types'

export function formatPrice(price: Price, locale = 'fr-FR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: price.currency ?? 'EUR',
  }).format(price.amountCents / 100)
}

export function space(token: number): string {
  return token === 0 ? '0' : `var(--ck-space-${token})`
}
