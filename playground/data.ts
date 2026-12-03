import type { DateTabItem, HowStep, NavLink, Price, PrepItem, SlotItem } from '@/index'

export const links: NavLink[] = [
  { label: 'Saveurs', href: '#saveurs' },
  { label: 'Comment ça marche', href: '#comment' },
  { label: 'Retrait', href: '#retrait' },
]

export const footer = {
  pickupLines: ['10 rue Pierre Semard, 69007 Lyon', 'Samedi et dimanche, 10h – 13h'],
  email: 'bonjour@alexanderpatisserie.fr',
  contactLines: ['Paiement sur place : carte ou espèces'],
}

export interface Flavor {
  id: string
  name: string
  description: string
  price: Price
  image: string
  soldOut?: boolean
  weightG?: number
}

// Préfixe de base de Vite : '/' en local, '/lib-composants/' sur GitHub Pages.
const photo = (name: string) => `${import.meta.env.BASE_URL}photos/${name}.png`

export const flavors: Flavor[] = [
  { id: 'classique', name: 'Le Classique', description: 'Beurre noisette, pépites de chocolat noir 70 %, cœur moelleux.', price: { amountCents: 350 }, image: photo('classique') },
  { id: 'eclats', name: 'Gros éclats & fleur de sel', description: 'Éclats de chocolat noir concassés à la main, fleur de sel de Guérande.', price: { amountCents: 400 }, image: photo('eclats') },
  { id: 'triple', name: 'Triple chocolat', description: 'Pâte cacao, chocolat noir, au lait et blanc. Pour les inconditionnels.', price: { amountCents: 420 }, image: photo('triple') },
  { id: 'avoine', name: 'Avoine & raisins', description: 'Flocons d’avoine, raisins blonds, cannelle et sucre muscovado.', price: { amountCents: 350 }, image: photo('avoine') },
  { id: 'vanille', name: 'Vanille & vermicelles', description: 'Vanille de Madagascar et vermicelles multicolores.', price: { amountCents: 350 }, image: photo('vanille'), soldOut: true },
]

export const days: DateTabItem[] = [
  { value: '2026-11-29', weekday: 'Dimanche', date: '29 nov.', meta: '2 créneaux' },
  { value: '2026-12-05', weekday: 'Samedi', date: '5 déc.', meta: '4 créneaux' },
  { value: '2026-12-06', weekday: 'Dimanche', date: '6 déc.', meta: '6 créneaux' },
  { value: '2026-12-12', weekday: 'Samedi', date: '12 déc.', meta: '6 créneaux' },
  { value: '2026-12-13', weekday: 'Dimanche', date: '13 déc.', meta: '6 créneaux' },
]

export const slots: SlotItem[] = [
  { value: '10:00', label: '10h – 10h30', remaining: 0 },
  { value: '10:30', label: '10h30 – 11h', remaining: 0 },
  { value: '11:00', label: '11h – 11h30', remaining: 18 },
  { value: '11:30', label: '11h30 – 12h', remaining: 24 },
  { value: '12:00', label: '12h – 12h30', remaining: 9 },
  { value: '12:30', label: '12h30 – 13h', remaining: 20 },
]

export const steps: HowStep[] = [
  { title: 'Composez votre boîte', text: 'Choisissez vos saveurs et les quantités. Le total s’affiche au fur et à mesure.', icon: 'cookie' },
  { title: 'Réservez un créneau', text: 'Samedi ou dimanche, par tranche de 30 minutes. Je cuis en fonction des réservations.', icon: 'calendar-check' },
  { title: 'Retirez et payez sur place', text: 'Vos cookies vous attendent, encore tièdes. Carte ou espèces, pas de paiement en ligne.', icon: 'card' },
]

// Exemple du panneau de production (page Composants).
export const prep: PrepItem[] = [
  { name: 'Le Classique', count: 34 },
  { name: 'Gros éclats & fleur de sel', count: 20 },
  { name: 'Triple chocolat', count: 14 },
  { name: 'Avoine & raisins', count: 18 },
  { name: 'Vanille & vermicelles', count: 0 },
]
