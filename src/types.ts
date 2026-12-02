export type Size = 'sm' | 'md' | 'lg'
export type Tone = 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
export type ButtonVariant = 'primary' | 'accent' | 'outline' | 'ghost'
export type SpaceToken = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

/** Statut d'une commande (badge de statut, ligne commande admin). */
export type OrderStatus = 'pending' | 'ready' | 'collected' | 'cancelled'

export interface Price {
  /** Montant en centimes pour éviter les erreurs d'arrondi. */
  amountCents: number
  currency?: string
}

export interface NavLink {
  label: string
  href: string
}

/** Jour de retrait affiché dans CkDateTabs. */
export interface DateTabItem {
  value: string
  /** Ex. « Samedi ». */
  weekday: string
  /** Ex. « 6 déc. ». */
  date: string
  /** Ex. « 6 créneaux ». */
  meta?: string
  disabled?: boolean
}

/** Créneau de retrait affiché dans CkSlotPicker. */
export interface SlotItem {
  value: string
  /** Ex. « 10h – 10h30 ». */
  label: string
  /** Places restantes ; 0 = complet. */
  remaining: number
}

/** Ligne d'une commande (récapitulatif, ticket de confirmation). */
export interface OrderLine {
  name: string
  quantity: number
  unitPrice: Price
}

/** Quantité à préparer pour une saveur (CkPrepPanel). */
export interface PrepItem {
  name: string
  count: number
}

/** Jour de la semaine affiché dans CkWeekBand. */
export interface WeekDay {
  /** Ex. « Lun » (desktop). */
  label: string
  /** Ex. « L » (mobile). */
  short: string
  open?: boolean
  /** Ex. « 5 déc. » (jours ouverts). */
  date?: string
}

/** Étape de « Comment ça marche ». */
export interface HowStep {
  title: string
  text: string
  icon?: 'cookie' | 'calendar-check' | 'card' | 'pin' | 'check'
}
