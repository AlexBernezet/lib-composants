<script setup lang="ts">
/** Capture d'écran d'un site livré, dans un cadre de navigateur (ou de téléphone). */
export interface CkBrowserFrameProps {
  src: string
  alt: string
  /** Adresse affichée dans la barre (ex. « monsite.fr »). */
  url?: string
  /** Proportions de la zone d'image, syntaxe aspect-ratio (par défaut 16/10, 9/19.5 en téléphone). */
  ratio?: string
  device?: 'desktop' | 'phone'
  /** Chargement de l'image : lazy par défaut, eager pour une image au-dessus de la ligne de flottaison. */
  loading?: 'lazy' | 'eager'
}

const props = withDefaults(defineProps<CkBrowserFrameProps>(), { device: 'desktop', loading: 'lazy' })
defineSlots<{ default?: () => unknown }>()

const ratio = () => props.ratio ?? (props.device === 'phone' ? '9/19.5' : '16/10')
</script>

<template>
  <div class="ck-browser-frame" :class="`ck-browser-frame--${device}`">
    <div class="ck-browser-frame__bar" aria-hidden="true">
      <template v-if="device === 'desktop'">
        <span class="ck-browser-frame__dots"><span /><span /><span /></span>
        <span v-if="url" class="ck-browser-frame__url">{{ url }}</span>
      </template>
      <span v-else class="ck-browser-frame__notch" />
    </div>
    <div class="ck-browser-frame__screen" :style="{ aspectRatio: ratio() }">
      <!-- Le slot remplace l'image (aperçu en attente de capture, vidéo…). -->
      <slot>
        <img class="ck-browser-frame__img" :src="src" :alt="alt" :loading="loading" decoding="async" />
      </slot>
    </div>
  </div>
</template>

<style>
.ck-browser-frame {
  overflow: hidden;
  border: 1px solid var(--ck-color-border);
  border-radius: var(--ck-radius-xl);
  background: var(--ck-color-surface);
  box-shadow: var(--ck-shadow-md);
  font-family: var(--ck-font-sans);
}
.ck-browser-frame__bar {
  display: flex;
  align-items: center;
  gap: var(--ck-space-4);
  min-height: 2.75rem;
  padding: 0 var(--ck-space-4);
  background: var(--ck-color-sand-300);
}
.ck-browser-frame__dots { display: inline-flex; gap: 6px; flex: none; }
.ck-browser-frame__dots span { width: 10px; height: 10px; border-radius: 50%; background: var(--ck-color-sand-500); }
.ck-browser-frame__url {
  min-width: 0;
  overflow: hidden;
  padding: 0.2rem 0.75rem;
  border-radius: var(--ck-radius-sm);
  background: var(--ck-color-surface);
  color: var(--ck-color-text-muted);
  font-size: var(--ck-font-size-sm);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ck-browser-frame__screen { position: relative; overflow: hidden; background: var(--ck-color-sand-100); }
.ck-browser-frame__img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center; }

.ck-browser-frame--phone {
  max-width: 20rem;
  padding: 0 0.5rem 0.5rem;
  border-radius: 2.25rem;
  background: var(--ck-color-sand-300);
}
.ck-browser-frame--phone .ck-browser-frame__bar { justify-content: center; min-height: 1.75rem; }
.ck-browser-frame__notch { width: 4.5rem; height: 6px; border-radius: var(--ck-radius-full); background: var(--ck-color-sand-500); }
.ck-browser-frame--phone .ck-browser-frame__screen { border-radius: 1.75rem; }
</style>
