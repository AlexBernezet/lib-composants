<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ICONS, type CalendarDay, type IconName, type OrderStatus } from '@/index'
import { days, flavors, footer, links, prep, slots, steps } from '../data'
import { CkRichTextEditor } from '@/rich-text-editor'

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

// — Site freelance : vitrine, études de cas, admin —
const codeSample = `export function creneauxLibres(jour: Date) {
  // une fournée = un créneau de 30 minutes
  return fournees.filter((f) => f.places > 0 && f.jour === jour)
}
await api.reserver({ boite, creneau: 'samedi 10h30' })`
const projectType = ref('vitrine')
const projectTypes = [
  { value: 'vitrine', label: 'Site vitrine' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'app', label: 'Application web ou mobile' },
  { value: 'mesure', label: 'Développement sur mesure' },
  { value: 'inconnu', label: 'Je ne sais pas encore' },
]
const facts = [
  { label: 'Type', value: 'Sur mesure' },
  { label: 'Durée', value: '6 semaines' },
  { label: 'Stack', value: 'vue · typescript · supabase', mono: true },
  { label: 'En ligne', value: 'exemple.fr', href: 'https://example.com' },
]
const proseHtml = '<h2>Le besoin</h2><p>Un site de <strong>commande en ligne</strong> simple à gérer, rapide sur mobile.</p><h3>Ce que j’ai fait</h3><ul><li>Créneaux de retrait</li><li>Admin à double authentification</li></ul><p>Le code reste <code>lisible</code> et <a href="#">documenté</a>.</p><blockquote><p>Livrer bien plutôt que vite.</p></blockquote>'
const adminItems = [
  { label: 'Études de cas', href: '#etudes' },
  { label: 'Demandes de devis', href: '#demandes', count: 2 },
  { label: 'Journal', href: '#journal' },
  { label: 'Réglages', href: '#reglages' },
]
const caseColumns = [
  { key: 'title', label: 'Projet', width: '40%' },
  { key: 'type', label: 'Type' },
  { key: 'status', label: 'Statut' },
  { key: 'updated', label: 'Mise à jour' },
  { key: 'actions', label: 'Actions', align: 'end' as const, hideLabel: true },
]
const caseRows = [
  { id: 1, title: 'Projet phare', slug: '/realisations/projet-phare', type: 'Sur mesure', published: true, updated: '12 nov.' },
  { id: 2, title: 'Nouvelle étude', slug: '/realisations/nouvelle-etude', type: 'Site vitrine', published: false, updated: '3 déc.' },
]
const rteHtml = ref('<p>Parcours de <strong>commande en ligne</strong> avec créneaux de retrait.</p><ul><li><p>Admin à double authentification</p></li><li><p>Emails automatiques</p></li></ul>')
const cover = ref<File | string | null>(null)
const seoTitle = ref('Site de commande pour une pâtisserie artisanale')
const seoDescription = ref('')
const snippet = ref('const total = lignes.reduce((s, l) => s + l.prix, 0)')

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

    <h2 class="sheet__part">Site freelance</h2>

    <section><h2 class="sheet__label">Extrait de code (four éteint) · Cadre de navigateur</h2>
      <div class="sheet__frame sheet__two">
        <CkCodeBlock :code="codeSample" filename="creneaux.ts" show-tabs />
        <div class="pg-row sheet__frames">
          <CkBrowserFrame src="" alt="" url="exemple.fr"><span class="sheet__stripes" /></CkBrowserFrame>
          <CkBrowserFrame src="" alt="" device="phone"><span class="sheet__stripes" /></CkBrowserFrame>
        </div>
      </div>
    </section>

    <section><h2 class="sheet__label">Cartes de réalisation : featured · compact · placeholder</h2>
      <div class="sheet__frame pg-stack">
        <CkCaseCard
          variant="featured"
          title="Projet phare"
          href="#"
          tag="Projet phare · e-commerce"
          summary="Commande en ligne avec créneaux de retrait, admin à double authentification et emails automatiques."
          :stack="['vue', 'typescript', 'supabase']"
          url="exemple.fr"
        />
        <div class="sheet__two">
          <CkCaseCard title="Nom du projet" href="#" summary="Site vitrine · une ligne de résultat" />
          <CkCaseCard variant="placeholder" title="Prochaine réalisation" />
        </div>
      </div>
    </section>

    <section><h2 class="sheet__label">Bandeau d’appel · Citation</h2>
      <div class="sheet__frame pg-stack">
        <CkCtaBand
          title="Je prends peu de projets à la fois"
          text="Chaque projet est planifié avec vous dès le départ, pour livrer bien plutôt que vite."
          cta-label="Réserver un appel de 30 min"
          cta-href="#"
          rounded
        />
        <CkQuote quote="Un site rapide, clair et facile à faire vivre, c’est ce qui fait revenir vos clients." author="Votre développeur" />
      </div>
    </section>

    <section><h2 class="sheet__label">Fiche de projet · Texte riche rendu</h2>
      <div class="sheet__frame pg-stack">
        <CkFactGrid :items="facts" />
        <CkProse :html="proseHtml" />
      </div>
    </section>

    <section><h2 class="sheet__label">Formulaire : liste déroulante · compteur · variante code · statuts</h2>
      <div class="sheet__frame sheet__grid">
        <CkSelect v-model="projectType" :options="projectTypes" label="Type de projet" />
        <CkSelect model-value="" :options="projectTypes" label="Budget" placeholder="Choisir…" optional />
        <CkSelect model-value="" :options="projectTypes" label="Délai" error="Choisissez un délai." />
        <CkInput v-model="seoTitle" label="Titre pour Google" hint="Laissé vide, le titre de l’étude est repris" :maxlength="60" show-count soft-limit />
        <CkTextarea v-model="seoDescription" label="Description pour Google" :maxlength="160" show-count soft-limit :rows="3" />
        <CkTextarea v-model="snippet" label="Extrait de code" variant="code" :rows="4" />
        <div class="pg-row">
          <CkStatusBadge tone="brand" label="Publiée" />
          <CkStatusBadge label="Brouillon" />
          <CkStatusBadge tone="info" label="Nouvelle" />
          <CkStatusBadge tone="warning" label="En cours" />
          <CkStatusBadge status="ready" />
        </div>
        <div class="pg-row"><CkLogo mark="code" name="Mon studio" /><CkLogo mark="code" icon-only name="Mon studio" /></div>
      </div>
    </section>

    <section><h2 class="sheet__label">Admin : menu latéral · tableau</h2>
      <div class="sheet__frame sheet__admin">
        <CkSidebarNav :items="adminItems" current="#etudes" title="Admin" label="Administration" :footer-link="{ label: '← Voir le site', href: '#' }">
          <template #header><CkLogo mark="code" name="Admin" tone="light" /></template>
        </CkSidebarNav>
        <CkDataTable :columns="caseColumns" :rows="caseRows" row-key="id" caption="Études de cas">
          <template #cell-title="{ row }">
            <strong>{{ row.title }}</strong><br /><code class="sheet__mono">{{ row.slug }}</code>
          </template>
          <template #cell-status="{ row }">
            <CkStatusBadge v-if="row.published" tone="brand" label="Publiée" :dot="false" size="md" />
            <CkStatusBadge v-else label="Brouillon" :dot="false" size="md" />
          </template>
          <template #cell-actions><CkButton variant="outline" size="sm">Modifier</CkButton></template>
        </CkDataTable>
      </div>
    </section>

    <section><h2 class="sheet__label">Admin : éditeur riche · dépôt d’image · aperçu Google</h2>
      <div class="sheet__frame sheet__two">
        <div class="pg-stack">
          <CkRichTextEditor v-model="rteHtml" label="Ce que j’ai fait" placeholder="Décrivez le travail réalisé…" />
          <CkFileDrop v-model="cover" label="Capture principale" ratio="16/10" :max-size-mb="5" />
        </div>
        <div class="pg-stack">
          <CkSerpPreview
            :title="seoTitle"
            :description="seoDescription"
            url="https://exemple.fr/realisations/projet-phare"
            fallback-title="Projet phare"
            fallback-description="Comment j’ai conçu un site de commande en ligne : créneaux de retrait, admin, pages rapides."
          />
          <CkFileDrop model-value="" label="Image de partage" hint="1200 × 630 px conseillé" />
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
.sheet__part { margin: var(--ck-space-6) 0 0; font-family: var(--ck-font-display); font-size: var(--ck-font-size-2xl); }
.sheet__frames { align-items: flex-start; }
.sheet__frames > .ck-browser-frame--desktop { flex: 1 1 16rem; }
.sheet__frames > .ck-browser-frame--phone { width: 9rem; }
.sheet__stripes { display: block; width: 100%; height: 100%; background: repeating-linear-gradient(135deg, var(--ck-color-sand-100) 0 14px, var(--ck-color-sand-250) 14px 28px); }
.sheet__admin { display: grid; gap: var(--ck-space-4); align-items: start; }
.sheet__mono { color: var(--ck-color-text-muted); font-family: var(--ck-font-mono); font-size: var(--ck-font-size-sm); }
.sheet__icons small { color: var(--ck-color-text-muted); font-size: 11px; }
@media (min-width: 768px) {
  .sheet__frame { padding: var(--ck-space-5); }
  .sheet__tabs { margin: calc(-1 * var(--ck-space-5)) calc(-1 * var(--ck-space-5)) 0; }
  .sheet__two { grid-template-columns: 1fr 1fr; }
  .sheet__steps { grid-template-columns: repeat(3, 1fr); }
  .sheet__stats { grid-template-columns: repeat(4, 1fr); }
  .sheet__admin { grid-template-columns: 16rem 1fr; align-items: stretch; }
}
</style>
