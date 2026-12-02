<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ICONS, type CalendarDay, type IconName, type OrderStatus } from '@/index'
import { days, flavors, footer, links, prep, slots, steps } from '../data'

const iconNames = Object.keys(ICONS) as IconName[]
const qty = reactive<Record<string, number>>({ classique: 0, eclats: 2 })
const day = ref('2026-12-06')
const slot = ref('11:00')
const status = ref<OrderStatus>('pending')
const sw = ref(true)
const prepOpen = ref(true)
// — Mascotte de confirmation —
const mascot = ref<{ replay: () => void } | null>(null)
const mascotDone = ref(0)
const mascotBox = ref<{ replay: () => void } | null>(null)
const mascotThanks = ref<{ replay: () => void } | null>(null)
// — Admin : onglets, calendrier, créneaux, produits —
const tabs = [
  { label: 'Commandes', href: '#onglet-commandes', icon: 'list' as const },
  { label: 'Calendrier', href: '#onglet-calendrier', icon: 'calendar' as const },
  { label: 'Produits', href: '#onglet-produits', icon: 'cookie' as const },
]
const tab = ref(tabs[0]!.href)
function pickTab(e: MouseEvent) {
  const a = (e.target as HTMLElement).closest('a')
  if (!a?.hash.startsWith('#onglet-')) return
  e.preventDefault() // reste sur la planche
  tab.value = a.getAttribute('href')!
}
const month = ref('2026-12')
const calDay = ref('2026-12-05')
const calDays: Record<string, CalendarDay> = {
  '2026-12-05': { state: 'open', info: '4 / 6 libres', fill: 0.55 },
  '2026-12-06': { state: 'open', info: '6 créneaux', fill: 0.1 },
  '2026-12-12': { state: 'almost-full', info: '1 créneau libre', fill: 0.9 },
  '2026-12-13': { state: 'open', info: '6 créneaux' },
  '2026-12-19': { state: 'full', info: 'Complet', fill: 1 },
  '2026-12-20': { state: 'open', info: '6 créneaux' },
  '2026-12-26': { state: 'closed', info: 'Fermé · Noël' },
  '2026-12-27': { state: 'closed', info: 'Fermé · Noël' },
}
const slotRows = reactive([
  { label: '10h – 10h30', booked: 24, open: true },
  { label: '11h – 11h30', booked: 18, open: true },
  { label: '12h30 – 13h', booked: 0, open: false },
])
const duration = ref(30)
const durations = [{ value: 15, label: '15 min' }, { value: 30, label: '30 min' }, { value: 60, label: '1 h' }]
const filter = ref('all')
const filters = [{ value: 'all', label: 'Toutes · 5' }, { value: 'on', label: 'En vente · 4' }, { value: 'off', label: 'Masquées · 1' }]
const onSale = reactive<Record<string, boolean>>({ classique: true, triple: true, vanille: false })
const editing = ref('triple')
const allergens = reactive<Record<string, boolean>>({ Gluten: true, Œufs: true, Lait: true, Soja: true, 'Fruits à coque': false, Sésame: false })

const lines = [
  { name: 'Le Classique', quantity: 4, unitPrice: { amountCents: 350 } },
  { name: 'Gros éclats & fleur de sel', quantity: 2, unitPrice: { amountCents: 400 } },
]
</script>

<template>
  <CkContainer as="main" class="pg-page sheet">
    <CkHeading :level="1" size="page">Composants</CkHeading>
    <p class="pg-lead">Miroir de la planche Figma. Redimensionnez la fenêtre (&lt; 640 / 768px) pour voir les variantes mobiles.</p>

    <section><h2 class="sheet__label">Bouton</h2>
      <div class="sheet__frame pg-row">
        <CkButton size="sm" arrow>Réserver</CkButton>
        <CkButton arrow>Réserver</CkButton>
        <CkButton variant="accent" size="sm" arrow>Réserver</CkButton>
        <CkButton variant="accent" arrow>Réserver</CkButton>
        <CkButton variant="outline" size="sm" arrow>Réserver</CkButton>
        <CkButton variant="outline" arrow>Réserver</CkButton>
        <CkButton variant="outline" size="sm" icon="logout" collapse>Se déconnecter</CkButton>
        <CkButton loading>Réserver</CkButton>
        <CkButton disabled>Réserver</CkButton>
      </div>
    </section>

    <section><h2 class="sheet__label">Badge de statut</h2>
      <div class="sheet__frame pg-row">
        <CkStatusBadge status="pending" /><CkStatusBadge status="ready" /><CkStatusBadge status="collected" /><CkStatusBadge status="cancelled" />
        <CkBadge tone="brand" dot>Cuits le matin même</CkBadge><CkBadge tone="accent" size="sm">Admin</CkBadge><CkBadge tone="brand" size="sm">6 cookies</CkBadge>
      </div>
    </section>

    <section><h2 class="sheet__label">Icônes</h2>
      <div class="sheet__frame pg-row sheet__icons">
        <span v-for="n in iconNames" :key="n" :title="n"><CkIcon :name="n" size="1.5rem" /><small>{{ n }}</small></span>
      </div>
    </section>

    <section><h2 class="sheet__label">Sélecteur de quantité · Onglet date · Créneau de retrait</h2>
      <div class="sheet__frame pg-stack">
        <div class="pg-row"><CkQuantityStepper v-model="qty.classique" /><CkQuantityStepper v-model="qty.eclats" /></div>
        <CkDateTabs v-model="day" :items="days" label="Jour de retrait" />
        <CkSlotPicker v-model="slot" :items="slots" label="Créneau de retrait" />
      </div>
    </section>

    <section><h2 class="sheet__label">Champ de formulaire</h2>
      <div class="sheet__frame sheet__grid">
        <CkInput label="Prénom" model-value="Marie" />
        <CkInput label="Prénom" model-value="Marie" hint="Cliquez pour l’état focus" />
        <CkInput label="Téléphone" model-value="06 12 34" error="Numéro invalide : 10 chiffres, ex. 06 12 34 56 78." />
        <CkTextarea label="Commentaire" optional placeholder="Allergie, message pour une boîte cadeau…" />
        <CkCheckbox :model-value="true" label="Je m’abonne à la newsletter" />
        <CkSwitch v-model="sw" label="Le Classique" spread />
      </div>
    </section>

    <section><h2 class="sheet__label">Logo · En-tête</h2>
      <div class="sheet__frame sheet__flush">
        <div class="pg-row sheet__pad"><CkLogo /><CkLogo size="lg" /><CkLogo icon-only /></div>
        <CkHeader :links="links" :current="links[0]?.href" cta-href="#" />
        <CkHeader tone="dark">
          <template #after-logo><CkBadge tone="accent" size="sm">Admin</CkBadge></template>
          <template #actions><CkButton variant="outline" size="sm" icon="logout" collapse>Se déconnecter</CkButton></template>
        </CkHeader>
      </div>
    </section>

    <section><h2 class="sheet__label">Mascotte · commande confirmée</h2>
      <div class="sheet__frame pg-row">
        <CkMascotCelebration ref="mascot" :size="120" @done="mascotDone++" />
        <CkMascotCelebration :size="96" :play="false" />
        <CkMascotCelebration :size="72" :play="false" loop-idle />
        <CkMascotCelebration ref="mascotBox" variant="box" :size="120" />
        <CkMascotCelebration variant="box" :size="96" :play="false" />
        <CkMascotCelebration ref="mascotThanks" variant="thanks" :size="120" />
        <CkButton variant="outline" size="sm" @click="mascot?.replay()">Rejouer</CkButton>
        <CkButton variant="outline" size="sm" @click="mascotBox?.replay()">Rejouer (boîte)</CkButton>
        <CkButton variant="outline" size="sm" @click="mascotThanks?.replay()">Rejouer (merci)</CkButton>
        <span>Terminée {{ mascotDone }} fois</span>
      </div>
    </section>

    <section><h2 class="sheet__label">Carte saveur (commande) · responsive</h2>
      <div class="sheet__frame sheet__sand sheet__cards">
        <CkFlavorCard v-for="f in [flavors[0]!, flavors[1]!, flavors[4]!]" :key="f.id" v-model:quantity="qty[f.id]" :name="f.name" :price="f.price" :description="f.description" :image-src="f.image" weight="≈ 110 g" :sold-out="f.soldOut" />
      </div>
    </section>

    <section><h2 class="sheet__label">Ligne saveur (mobile) · layout="row"</h2>
      <div class="sheet__frame sheet__sand sheet__narrow pg-stack">
        <CkFlavorCard v-for="f in [flavors[0]!, flavors[1]!, flavors[4]!]" :key="f.id" v-model:quantity="qty[f.id]" layout="row" :name="f.name" :price="f.price" :image-src="f.image" :sold-out="f.soldOut" />
      </div>
    </section>

    <section><h2 class="sheet__label">Tuile saveur (accueil) · grille bento / carrousel mobile</h2>
      <div class="sheet__frame sheet__sand">
        <CkFlavorGrid swipe-hint="Faites glisser pour tout voir →">
          <CkFlavorTile v-for="(f, i) in flavors" :key="f.id" :name="f.name" :price="f.price" :description="f.description" :image-src="f.image" :sold-out="f.soldOut" :featured="i === 0" />
        </CkFlavorGrid>
      </div>
    </section>

    <section><h2 class="sheet__label">Étapes · Encart · Récap · Ticket</h2>
      <div class="sheet__frame sheet__two">
        <div class="pg-stack">
          <CkStepHeading :step="1" title="Choisissez vos saveurs" description="Gros cookies d’environ 110 g." />
          <CkInfoBox icon="calendar" title="Samedi 5 décembre · 11h – 11h30" text="10 rue Pierre Semard, 69007 Lyon" />
          <CkCheckList :items="['Paiement au retrait', 'Sans compte', 'Fait main']" />
          <CkPickupCard title="Samedi 5 décembre" text="Retrait entre 10h et 13h · 14 créneaux libres" />
          <CkOrderSummary :lines="lines" :pickup="{ title: 'Samedi 5 décembre · 11h – 11h30', text: '10 rue Pierre Semard, 69007 Lyon' }" note="Vous recevez un email de confirmation." />
        </div>
        <CkTicket date="Samedi 5 décembre" time="11h – 11h30" reference="Commande n° 7F3A-92C1" status="pending" :lines="lines" :address="{ title: '10 rue Pierre Semard, 69007 Lyon', text: 'Sonnez à « Alexander Pâtisserie », je descends avec votre boîte.' }" />
      </div>
    </section>

    <section><h2 class="sheet__label">Accueil : bandeau weekend · Comment ça marche</h2>
      <div class="sheet__frame pg-stack">
        <CkWeekBand title="Ouvert seulement le weekend" text="Le four ne tourne que le samedi et le dimanche matin." footnote="Commandes ouvertes jusqu’à la veille, 20h." />
        <div class="sheet__steps"><CkStepCard v-for="(s, i) in steps" :key="s.title" :step="i + 1" :title="s.title" :text="s.text" :icon="s.icon" /></div>
      </div>
    </section>

    <section><h2 class="sheet__label">Admin : chiffres · production · créneau · ligne commande</h2>
      <div class="sheet__frame pg-stack">
        <div class="sheet__stats">
          <CkStatCard label="Commandes" :value="12" hint="dont 1 annulée" />
          <CkStatCard label="Cookies à préparer" :value="86" hint="sur 144 places" />
          <CkStatCard label="À encaisser" value="318,50 €" hint="paiement au retrait" />
          <CkStatCard label="Retirées" value="0 / 11" hint="le jour J" />
        </div>
        <div class="sheet__two">
          <CkSlotGroup title="10h – 10h30" meta="24 / 24 cookies">
            <CkOrderRow v-model:status="status" customer-name="Marie Durand" phone="06 12 34 56 78" summary="4 Classique · 2 Éclats" :total="{ amountCents: 2200 }" />
          </CkSlotGroup>
          <CkPrepPanel v-model:open="prepOpen" title="À préparer samedi" :items="prep" collapsible />
        </div>
      </div>
    </section>
    <section><h2 class="sheet__label">Fil d’Ariane · Question FAQ</h2>
      <div class="sheet__frame pg-stack">
        <CkBreadcrumb :items="[{ label: 'Accueil', href: '#' }, { label: 'Nos cookies', href: '#' }, { label: 'Le Classique' }]" />
        <div>
          <CkFaqItem question="Jusqu’à quand puis-je réserver ?" answer="Jusqu’à la veille du retrait, 20h. Après, le four est déjà programmé !" open />
          <CkFaqItem question="Faites-vous la livraison ?" answer="Non, uniquement du retrait sur place." />
        </div>
      </div>
    </section>

    <section><h2 class="sheet__label">Admin : onglets · calendrier · créneaux · produits · filtres · allergènes</h2>
      <div class="sheet__frame pg-stack">
        <div class="sheet__tabs" @click="pickTab">
          <CkNavTabs :items="tabs" :current="tab" label="Exemple d’onglets admin">
            <template #end><a class="sheet__link" href="#">Voir le site <CkIcon name="external" size="0.9rem" /></a></template>
          </CkNavTabs>
        </div>
        <div class="sheet__two">
          <CkCalendarMonth v-model:month="month" v-model:selected="calDay" :days="calDays" today="2026-12-01" />
          <div class="pg-stack">
            <CkSegmented v-model="duration" :options="durations" label="Durée d’un créneau" block />
            <CkSlotEditRow v-for="r in slotRows" :key="r.label" v-model:open="r.open" :label="r.label" :booked="r.booked" :capacity="24" />
          </div>
        </div>
        <CkSegmented v-model="filter" :options="filters" label="Filtrer les saveurs" variant="pills" />
        <CkProductRow
          v-for="f in flavors.filter((x) => x.id in onSale)"
          :key="f.id"
          v-model:on-sale="onSale[f.id]"
          :name="f.name"
          :description="f.description"
          :price="f.price"
          :image-src="f.image"
          :selected="editing === f.id"
          @edit="editing = editing === f.id ? '' : f.id"
        />
        <div class="pg-row">
          <CkChip v-for="(_, a) in allergens" :key="a" v-model="allergens[a]" :label="a" />
        </div>
      </div>
    </section>
  </CkContainer>
  <CkFooter v-bind="footer" :links="[{ label: 'Nos cookies', href: '#' }, { label: 'FAQ', href: '#' }]" :bottom-links="[{ label: 'Mentions légales', href: '#' }]" />
</template>

<style>
.sheet { display: grid; gap: var(--ck-space-6); }
.sheet__label { margin: 0 0 var(--ck-space-3); font-size: var(--ck-font-size-xs); font-weight: 600; letter-spacing: 0.04em; }
.sheet__frame { padding: var(--ck-space-4); border: 1px dashed var(--ck-color-sand-500); border-radius: var(--ck-radius-lg); background: var(--ck-color-surface); }
.sheet__sand { background: var(--ck-color-surface-sunken); border-style: solid; border-color: transparent; }
.sheet__flush { padding: 0; overflow: hidden; display: grid; gap: var(--ck-space-3); }
.sheet__pad { padding: var(--ck-space-4); }
.sheet__grid { display: grid; gap: var(--ck-space-5); grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); align-items: start; }
.sheet__cards { display: grid; gap: var(--ck-space-4); grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
.sheet__narrow { max-width: 22rem; }
.sheet__two { display: grid; gap: var(--ck-space-5); align-items: start; }
.sheet__steps { display: grid; gap: var(--ck-space-3); }
.sheet__stats { display: grid; gap: var(--ck-space-3); grid-template-columns: repeat(2, 1fr); }
.sheet__icons span { display: inline-grid; justify-items: center; gap: 4px; width: 5.5rem; color: var(--ck-color-text); }
.sheet__tabs { margin: calc(-1 * var(--ck-space-4)) calc(-1 * var(--ck-space-4)) 0; overflow: hidden; border-radius: var(--ck-radius-lg) var(--ck-radius-lg) 0 0; }
.sheet__link { display: inline-flex; align-items: center; gap: 0.35rem; color: var(--ck-color-caramel-700); font-weight: var(--ck-font-weight-semibold); text-decoration: none; }
.sheet__icons small { color: var(--ck-color-text-muted); font-size: 11px; }
@media (min-width: 768px) {
  .sheet__frame { padding: var(--ck-space-5); }
  .sheet__tabs { margin: calc(-1 * var(--ck-space-5)) calc(-1 * var(--ck-space-5)) 0; }
  .sheet__two { grid-template-columns: 1fr 1fr; }
  .sheet__steps { grid-template-columns: repeat(3, 1fr); }
  .sheet__stats { grid-template-columns: repeat(4, 1fr); }
}
</style>
