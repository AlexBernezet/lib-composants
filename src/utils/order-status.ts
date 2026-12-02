import type { OrderStatus, Tone } from '../types'

/** Libellé et ton de badge pour chaque statut de commande. */
export const ORDER_STATUS: Record<OrderStatus, { label: string; tone: Tone }> = {
  pending: { label: 'En attente', tone: 'warning' },
  ready: { label: 'Prête', tone: 'success' },
  collected: { label: 'Retirée', tone: 'neutral' },
  cancelled: { label: 'Annulée', tone: 'danger' },
}
