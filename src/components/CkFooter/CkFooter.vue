<script setup lang="ts">
export interface CkFooterProps {
  name?: string
  tagline?: string
  /** Lignes de l'adresse / horaires de retrait. */
  pickupLines?: string[]
  email?: string
  /** Lignes complémentaires du bloc contact (ex. moyens de paiement). */
  contactLines?: string[]
}

withDefaults(defineProps<CkFooterProps>(), {
  name: 'Alexander Pâtisserie',
  tagline: 'Cookies artisanaux du weekend',
  pickupLines: () => [],
  contactLines: () => [],
})
</script>

<template>
  <footer class="ck-footer">
    <div class="ck-footer__inner">
      <div class="ck-footer__col">
        <p class="ck-footer__name">{{ name }}</p>
        <p class="ck-footer__text">{{ tagline }}</p>
      </div>
      <div v-if="pickupLines.length" class="ck-footer__col">
        <h2 class="ck-footer__title">Retrait</h2>
        <p v-for="line in pickupLines" :key="line" class="ck-footer__text">{{ line }}</p>
      </div>
      <div v-if="email || contactLines.length" class="ck-footer__col">
        <h2 class="ck-footer__title">Contact</h2>
        <p v-if="email" class="ck-footer__text">
          <a :href="`mailto:${email}`" class="ck-footer__link ck-focus-ring">{{ email }}</a>
        </p>
        <p v-for="line in contactLines" :key="line" class="ck-footer__text">{{ line }}</p>
      </div>
      <slot />
    </div>
  </footer>
</template>

<style>
.ck-footer {
  background: var(--ck-color-surface-sunken);
  color: var(--ck-color-text);
  font-family: var(--ck-font-sans);
}
.ck-footer__inner {
  display: grid;
  gap: var(--ck-space-5);
  max-width: var(--ck-container-max);
  margin-inline: auto;
  padding: var(--ck-space-6) var(--ck-space-4);
  box-sizing: border-box;
}
.ck-footer__col { display: flex; flex-direction: column; gap: var(--ck-space-1); }
.ck-footer__name {
  margin: 0;
  font-family: var(--ck-font-display);
  font-size: var(--ck-font-size-xl);
  font-weight: var(--ck-font-weight-semibold);
  letter-spacing: -0.01em;
}
.ck-footer__title { margin: 0 0 var(--ck-space-1); font-size: var(--ck-font-size-sm); font-weight: var(--ck-font-weight-semibold); }
.ck-footer__text { margin: 0; font-size: var(--ck-font-size-sm); line-height: 1.7; color: var(--ck-color-text-muted); }
.ck-footer__link { color: var(--ck-color-link); text-decoration: none; }
.ck-footer__link:hover { text-decoration: underline; }

@media (min-width: 768px) {
  .ck-footer__inner { grid-template-columns: repeat(3, 1fr); padding: var(--ck-space-7) var(--ck-space-6); }
}
</style>
