<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

export interface CkMascotCelebrationProps {
  /** Largeur et hauteur en pixels. */
  size?: number
  /** Joue l'animation au montage ; false = pose finale directe. */
  play?: boolean
  /** Après l'animation, respiration très légère en boucle (variantes jump et thanks). */
  loopIdle?: boolean
  /**
   * jump : la mascotte saute de joie (1,8 s).
   * thanks : même saut, puis une bulle « Merci ! » (2,4 s).
   * box : debout à côté de la boîte, elle la regarde, saute dedans, fait coucou, puis la boîte se ferme (3,4 s).
   * fold : elle monte sa boîte à partir d'un carton à plat, pan par pan, puis la ferme (3,2 s).
   */
  variant?: 'jump' | 'thanks' | 'box' | 'fold'
  /** Texte de la bulle (variante thanks). Court : il doit tenir dans la bulle. */
  message?: string
}

const props = withDefaults(defineProps<CkMascotCelebrationProps>(), {
  size: 120,
  play: true,
  loopIdle: false,
  variant: 'jump',
  message: 'Merci !',
})

const emit = defineEmits<{ done: [] }>()

/** Durée totale de chaque variante (doit rester alignée sur les keyframes ci-dessous). */
const DURATIONS = { jump: 1800, thanks: 2400, box: 3400, fold: 3200 } as const

const playing = ref(false)
const finished = ref(false)
// Changer la clé remonte le SVG : les animations CSS repartent de zéro.
const runId = ref(0)
let timer: ReturnType<typeof setTimeout> | undefined

function reducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

function finish() {
  playing.value = false
  finished.value = true
  emit('done')
}

/** Rejoue l'animation depuis le début (pose finale directe si mouvements réduits). */
function replay() {
  clearTimeout(timer)
  finished.value = false
  if (reducedMotion()) {
    playing.value = false
    finish()
    return
  }
  runId.value++
  playing.value = true
  timer = setTimeout(finish, DURATIONS[props.variant])
}

// Rien côté serveur (SSG) : la pose finale est rendue, l'animation démarre au montage.
onMounted(() => {
  if (props.play) replay()
  else finish()
})

watch(
  () => props.play,
  (play) => {
    if (play) replay()
  },
)
watch(
  () => props.variant,
  () => {
    if (props.play) replay()
  },
)

type Variant = NonNullable<CkMascotCelebrationProps['variant']>
// Placement de la mascotte (dessinée centrée en 100,100) selon la variante.
const MASCOT_TRANSFORMS: Partial<Record<Variant, string>> = {
  // à mi-taille, la tête dépassant de la boîte
  box: 'translate(100 112) scale(0.5) translate(-100 -100)',
  // à mi-taille, debout au sol à gauche de la boîte
  fold: 'translate(52 142) scale(0.5) translate(-100 -100)',
}
const mascotTransform = computed(() => MASCOT_TRANSFORMS[props.variant])
// thanks : toute la scène du saut un peu réduite et décalée à gauche pour laisser la place à la bulle.
const THANKS_SCENE = 'translate(70 112) scale(0.72) translate(-100 -100)'
// fold : la boîte, plus petite, à droite de la mascotte.
const FOLD_BOX = 'translate(79 61) scale(0.62)'
const BADGE_TRANSFORMS: Partial<Record<Variant, string>> = {
  box: 'translate(-6 24)',
  fold: 'translate(168 170) scale(0.8) translate(-153 -153)',
}
const badgeTransform = computed(() => BADGE_TRANSFORMS[props.variant])
const jumpLike = computed(() => props.variant === 'jump' || props.variant === 'thanks')
const bubbleFont = computed(() => Math.min(20, Math.floor(150 / Math.max(props.message.length, 1))))

onBeforeUnmount(() => clearTimeout(timer))

defineExpose({ replay })

// Pépites et miettes qui jaillissent pendant le saut : position d'arrivée relative au centre.
const crumbs = [
  { x: -58, y: -46, r: 4, chip: false, d: 0 },
  { x: -70, y: 2, r: 5, chip: true, d: 40 },
  { x: -34, y: -74, r: 3, chip: false, d: 80 },
  { x: 36, y: -76, r: 4, chip: true, d: 20 },
  { x: 66, y: -38, r: 3, chip: false, d: 60 },
  { x: 74, y: 8, r: 4, chip: true, d: 100 },
]
</script>

<template>
  <span
    class="ck-mascot-celebration"
    :class="[`ck-mascot-celebration--${variant}`, { 'is-playing': playing, 'is-idle': loopIdle && finished && jumpLike }]"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <!-- Décoratif : le message de confirmation porte l'information. -->
    <svg :key="runId" viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" focusable="false">
      <g :transform="variant === 'thanks' ? THANKS_SCENE : undefined">
      <ellipse v-if="jumpLike" class="ck-mc__shadow" cx="100" cy="184" rx="34" ry="5" />

      <!-- Variante box : intérieur de la boîte, derrière la mascotte -->
      <g v-if="variant === 'box'" class="ck-mc__box">
        <ellipse class="ck-mc__box-shadow" cx="100" cy="195" rx="56" ry="5" />
        <!-- ombre de la mascotte, debout au sol à gauche de la boîte -->
        <ellipse class="ck-mc__ground-shadow" cx="10" cy="195" rx="22" ry="4" />
        <rect class="ck-mc__box-inside" x="53" y="112" width="94" height="10" rx="2" />
      </g>

      <!-- Variante fold : ombres et paroi du fond, qui se relève en premier -->
      <template v-if="variant === 'fold'">
        <ellipse class="ck-mc__fold-shadow" cx="52" cy="181" rx="21" ry="3.5" />
        <g :transform="FOLD_BOX">
          <ellipse class="ck-mc__box-shadow" cx="100" cy="195" rx="56" ry="5" />
          <path class="ck-mc__fold-back" d="M50 120 H150 L146 192 H54 Z" />
        </g>
      </template>

      <g v-if="jumpLike" class="ck-mc__crumbs">
        <g v-for="(c, i) in crumbs" :key="i" class="ck-mc__crumb" :style="{ '--dx': `${c.x}px`, '--dy': `${c.y}px`, animationDelay: `${c.d}ms` }">
          <path v-if="c.chip" class="ck-mc__chip" d="M95.5 98 C96 94 103 93.5 105 97 C107 100.5 104.5 105 100 105 C96 105 94.5 101.5 95.5 98Z" />
          <circle v-else class="ck-mc__crumb-dot" cx="100" cy="100" :r="c.r" />
        </g>
      </g>

      <g class="ck-mc__mascot">
        <!-- Variante box : hop = déplacement vertical (gravité), squash = écrasement/étirement et inclinaison -->
        <g class="ck-mc__hop">
        <g class="ck-mc__squash">
        <g :transform="mascotTransform">
        <g class="ck-mc__breathe">
          <!-- Jambes et bras derrière le corps -->
          <rect class="ck-mc__limb" x="81" y="146" width="14" height="30" rx="7" />
          <rect class="ck-mc__limb" x="105" y="146" width="14" height="30" rx="7" />
          <g class="ck-mc__arm ck-mc__arm--left">
            <rect class="ck-mc__limb" x="39" y="98" width="14" height="40" rx="7" />
            <path class="ck-mc__chip" d="M42 124 C43 120.5 49 120.5 50 124 C51 127 48 129.5 46 129.5 C43.5 129.5 41.5 127 42 124Z" />
          </g>
          <g class="ck-mc__arm ck-mc__arm--right">
            <rect class="ck-mc__limb" x="147" y="98" width="14" height="40" rx="7" />
            <path class="ck-mc__chip" d="M150 118 C151 114.5 157 114.5 158 118 C159 121 156 123.5 154 123.5 C151.5 123.5 149.5 121 150 118Z" />
          </g>

          <!-- Corps -->
          <circle class="ck-mc__body" cx="100" cy="100" r="57" />
          <ellipse class="ck-mc__shine" cx="88" cy="76" rx="34" ry="22" />

          <!-- Pépites -->
          <g class="ck-mc__chips">
            <path class="ck-mc__chip" d="M80 64 C81 58 90 57 93 62 C96 67 92 72 87 72 C81.5 72 79 68.5 80 64Z" />
            <path class="ck-mc__chip" d="M120 52 C121 44 131 41 135 47 C139 53 136 62 129 63 C122 64 119 58 120 52Z" />
            <path class="ck-mc__chip" d="M71 136 C72 130.5 80 129.5 83 134 C85.5 138 83 143 78 143 C73 143 70.5 140 71 136Z" />
            <path class="ck-mc__chip" d="M116 142 C116.5 136.5 125 135 128 139.5 C130.5 143.5 127.5 148.5 122.5 148 C118 147.5 115.5 145.5 116 142Z" />
            <path class="ck-mc__chip" d="M145 113 C146 108 153 107 155.5 111.5 C157.5 115.5 154.5 120.5 150 120 C146 119.5 144.5 116.5 145 113Z" />
          </g>

          <!-- Joues -->
          <ellipse class="ck-mc__blush" cx="64" cy="117" rx="9" ry="4.5" />
          <ellipse class="ck-mc__blush" cx="136" cy="117" rx="9" ry="4.5" />

          <!-- Yeux : iris, reflets, puis paupière par-dessus pour le clignement -->
          <g v-for="cx in [74, 126]" :key="cx">
            <circle class="ck-mc__eye-ring" :cx="cx" cy="101" r="14" />
            <g class="ck-mc__look">
              <circle class="ck-mc__eye" :cx="cx" cy="101" r="10.5" />
              <circle class="ck-mc__glint" :cx="cx + 4" cy="96" r="4.2" />
              <circle class="ck-mc__glint" :cx="cx - 4.5" cy="106" r="1.9" />
            </g>
            <ellipse class="ck-mc__lid" :cx="cx" cy="101" rx="15" ry="15" />
          </g>

          <!-- Bouche -->
          <path class="ck-mc__mouth" d="M94 115 Q100 124 106 115 Z" />
          <path class="ck-mc__tongue" d="M97 119.5 Q100 117.5 103 119.5 Q100 121.5 97 119.5 Z" />
        </g>
        </g>
        </g>
        </g>
      </g>

      <!-- Variante box : face avant (cache le bas de la mascotte) et rabats -->
      <g v-if="variant === 'box'" class="ck-mc__box">
        <path class="ck-mc__box-front" d="M50 120 H150 L146 192 H54 Z" />
        <rect class="ck-mc__box-label" x="80" y="142" width="40" height="26" rx="5" />
        <circle class="ck-mc__box-cookie" cx="100" cy="155" r="7.5" />
        <circle class="ck-mc__chip" cx="97.5" cy="152.5" r="1.6" />
        <circle class="ck-mc__chip" cx="102.5" cy="154" r="1.4" />
        <circle class="ck-mc__chip" cx="99" cy="158" r="1.5" />
        <rect class="ck-mc__flap ck-mc__flap--left" x="50" y="115" width="50" height="9" rx="2.5" />
        <rect class="ck-mc__flap ck-mc__flap--right" x="100" y="115" width="50" height="9" rx="2.5" />
      </g>

      <!-- Variante fold : face avant (se relève), puis rabats (d'abord à plat, puis fermés) -->
      <g v-if="variant === 'fold'" :transform="FOLD_BOX">
        <g class="ck-mc__fold-front">
          <path class="ck-mc__box-front" d="M50 120 H150 L146 192 H54 Z" />
          <rect class="ck-mc__box-label" x="80" y="142" width="40" height="26" rx="5" />
          <circle class="ck-mc__box-cookie" cx="100" cy="155" r="7.5" />
          <circle class="ck-mc__chip" cx="97.5" cy="152.5" r="1.6" />
          <circle class="ck-mc__chip" cx="102.5" cy="154" r="1.4" />
          <circle class="ck-mc__chip" cx="99" cy="158" r="1.5" />
        </g>
        <rect class="ck-mc__flap ck-mc__flap--left" x="50" y="115" width="50" height="9" rx="2.5" />
        <rect class="ck-mc__flap ck-mc__flap--right" x="100" y="115" width="50" height="9" rx="2.5" />
      </g>

      <g :transform="badgeTransform">
        <g class="ck-mc__badge">
          <circle class="ck-mc__badge-bg" cx="153" cy="153" r="17" />
          <path class="ck-mc__check" d="M145.5 153.5 L150.8 158.5 L161 147.5" />
        </g>
      </g>
      </g>

      <!-- Variante thanks : bulle de remerciement -->
      <g v-if="variant === 'thanks'" class="ck-mc__bubble">
        <path class="ck-mc__bubble-bg" d="M118 22 H186 Q194 22 194 30 V58 Q194 66 186 66 H134 L116 82 L122 66 H118 Q110 66 110 58 V30 Q110 22 118 22 Z" />
        <text class="ck-mc__bubble-text" x="152" y="44" text-anchor="middle" dominant-baseline="central" :font-size="bubbleFont">{{ message }}</text>
      </g>
    </svg>
  </span>
</template>

<style>
.ck-mascot-celebration {
  --_outline: var(--ck-color-cocoa-700);
  --_dough: #f2c987;
  --_chip: #5b3320;
  --_blush: #f19a8a;
  display: inline-block;
  flex: none;
  line-height: 0;
}
.ck-mascot-celebration svg { overflow: visible; }

/* — Pose finale (état par défaut) — */
.ck-mc__body { fill: var(--_dough); stroke: var(--_outline); stroke-width: 3.5; }
.ck-mc__shine { fill: #fbe2b4; opacity: 0.55; }
.ck-mc__limb { fill: var(--_dough); stroke: var(--_outline); stroke-width: 3; }
.ck-mc__chip { fill: var(--_chip); }
.ck-mc__blush { fill: var(--_blush); opacity: 0.6; }
.ck-mc__eye-ring { fill: #7a4521; }
.ck-mc__eye { fill: var(--ck-color-cocoa-900); }
.ck-mc__glint { fill: #fff; }
.ck-mc__lid { fill: var(--_dough); transform: scaleY(0); transform-box: fill-box; transform-origin: 50% 0; }
.ck-mc__mouth { fill: var(--ck-color-cocoa-800); stroke: var(--ck-color-cocoa-800); stroke-width: 1.5; stroke-linejoin: round; }
.ck-mc__tongue { fill: var(--_blush); }
.ck-mc__shadow { fill: var(--ck-color-cocoa-900); opacity: 0.12; transform-box: fill-box; transform-origin: 50% 50%; }
.ck-mc__crumb { opacity: 0; }
.ck-mc__crumb-dot { fill: var(--ck-color-caramel-500); }
.ck-mc__badge-bg { fill: var(--ck-color-caramel-500); stroke: var(--ck-color-paper); stroke-width: 3.5; }
.ck-mc__check { fill: none; stroke: var(--ck-color-cocoa-800); stroke-width: 3.6; stroke-linecap: round; stroke-linejoin: round; }

.ck-mc__mascot,
.ck-mc__breathe { transform-box: fill-box; transform-origin: 50% 100%; }
.ck-mc__arm { transform-box: fill-box; transform-origin: 50% 10%; }
.ck-mc__badge { transform-box: fill-box; transform-origin: 50% 50%; }

/* — Animation : 1,8 s, une seule fois (pourcentages de 1800 ms) — */
.is-playing .ck-mc__mascot { animation: ck-mc-body 1.8s cubic-bezier(0.3, 0.7, 0.4, 1) both; }
.is-playing .ck-mc__shadow { animation: ck-mc-shadow 1.8s ease-out both; }
.is-playing .ck-mc__lid { animation: ck-mc-blink 1.8s linear both; }
.is-playing .ck-mc__blush { animation: ck-mc-blush 1.8s ease-out both; }
.is-playing .ck-mc__arm--left { animation: ck-mc-arm-left 1.8s ease-in-out both; }
.is-playing .ck-mc__arm--right { animation: ck-mc-arm-right 1.8s ease-in-out both; }
.is-playing .ck-mc__crumb { animation: ck-mc-crumb 1.8s ease-out both; }
.is-playing .ck-mc__badge { animation: ck-mc-badge 1.8s cubic-bezier(0.3, 1.4, 0.5, 1) both; }

/* 0–300 ms arrivée avec rebond · 700–1200 ms saut · retour au sol */
@keyframes ck-mc-body {
  0% { opacity: 0; transform: translateY(40px) scale(0.6); }
  10% { opacity: 1; transform: translateY(-6px) scale(1.05); }
  17% { transform: translateY(0) scale(1); }
  39% { transform: translateY(0) scale(1, 1); }
  43% { transform: translateY(0) scale(1.06, 0.92); }
  53% { transform: translateY(-28px) scale(0.97, 1.04); }
  63% { transform: translateY(0) scale(1, 1); }
  66% { transform: translateY(0) scale(1.04, 0.95); }
  71%, 100% { opacity: 1; transform: translateY(0) scale(1, 1); }
}
@keyframes ck-mc-shadow {
  0% { opacity: 0; transform: scale(0.4); }
  17%, 39% { opacity: 0.12; transform: scale(1); }
  53% { opacity: 0.06; transform: scale(0.7); }
  63%, 100% { opacity: 0.12; transform: scale(1); }
}
/* 300–700 ms : clignement, puis un second, plus bref, à la fin */
@keyframes ck-mc-blink {
  0%, 19% { transform: scaleY(0); }
  22% { transform: scaleY(1); }
  26%, 86% { transform: scaleY(0); }
  88.5% { transform: scaleY(1); }
  91%, 100% { transform: scaleY(0); }
}
@keyframes ck-mc-blush {
  0%, 17% { opacity: 0.3; }
  39%, 100% { opacity: 0.6; }
}
@keyframes ck-mc-arm-left {
  0%, 39% { transform: rotate(0deg); }
  47%, 58% { transform: rotate(140deg); }
  52% { transform: rotate(125deg); }
  70%, 100% { transform: rotate(0deg); }
}
@keyframes ck-mc-arm-right {
  0%, 39% { transform: rotate(0deg); }
  47%, 58% { transform: rotate(-140deg); }
  52% { transform: rotate(-125deg); }
  70%, 100% { transform: rotate(0deg); }
}
/* 760–1500 ms : jaillissent pendant le saut, retombent et s'effacent */
@keyframes ck-mc-crumb {
  0%, 42% { opacity: 0; transform: translate(0, 0) scale(0.4); }
  46% { opacity: 1; }
  56% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
  83% { opacity: 0; transform: translate(var(--dx), calc(var(--dy) + 34px)) scale(0.8); }
  100% { opacity: 0; transform: translate(var(--dx), calc(var(--dy) + 34px)) scale(0.8); }
}
/* 1200–1500 ms : la coche apparaît en « pop » */
@keyframes ck-mc-badge {
  0%, 67% { opacity: 0; transform: scale(0); }
  80% { opacity: 1; transform: scale(1.18); }
  88%, 100% { opacity: 1; transform: scale(1); }
}

/* — Variante box : 2,8 s — saut dans la boîte, coucou, fermeture — */
.ck-mc__box-shadow { fill: var(--ck-color-cocoa-900); opacity: 0.12; }
.ck-mc__box-inside { fill: #6b4022; }
.ck-mc__box-front { fill: #d9a96b; stroke: var(--_outline); stroke-width: 3.5; stroke-linejoin: round; }
.ck-mc__box-label { fill: var(--ck-color-paper); stroke: var(--_outline); stroke-width: 2; }
.ck-mc__box-cookie { fill: var(--_dough); stroke: var(--_outline); stroke-width: 1.6; }
.ck-mc__flap { fill: #e6bb80; stroke: var(--_outline); stroke-width: 3; transform-box: fill-box; }
.ck-mc__flap--left { transform-origin: 0% 50%; }
.ck-mc__flap--right { transform-origin: 100% 50%; }
.ck-mc__box { transform-box: fill-box; transform-origin: 50% 100%; }
/* Pose finale : la mascotte est au fond de la boîte fermée. */
.ck-mascot-celebration--box .ck-mc__hop { transform: translateY(40px); }
.ck-mc__squash { transform-box: fill-box; transform-origin: 50% 100%; }

.ck-mc__ground-shadow { fill: var(--ck-color-cocoa-900); opacity: 0; transform-box: fill-box; transform-origin: 50% 50%; }

.ck-mascot-celebration--box.is-playing .ck-mc__mascot { animation: ck-mc-box-x 3.4s linear both; }
.ck-mascot-celebration--box.is-playing .ck-mc__hop { animation: ck-mc-box-y 3.4s both; }
.ck-mascot-celebration--box.is-playing .ck-mc__squash { animation: ck-mc-box-squash 3.4s ease-in-out both; }
.ck-mascot-celebration--box.is-playing .ck-mc__ground-shadow { animation: ck-mc-ground-shadow 3.4s ease-out both; }
.ck-mascot-celebration--box.is-playing .ck-mc__look { animation: ck-mc-look 3.4s ease-in-out both; }
.ck-mascot-celebration--box.is-playing .ck-mc__box { animation: ck-mc-box-in 3.4s ease-out both; }
.ck-mascot-celebration--box.is-playing .ck-mc__flap--left { animation: ck-mc-flap-left 3.4s ease-in-out both; }
.ck-mascot-celebration--box.is-playing .ck-mc__flap--right { animation: ck-mc-flap-right 3.4s ease-in-out both; }
.ck-mascot-celebration--box.is-playing .ck-mc__lid { animation: ck-mc-box-blink 3.4s linear both; }
.ck-mascot-celebration--box.is-playing .ck-mc__arm--left { animation: ck-mc-box-arm-left 3.4s ease-in-out both; }
.ck-mascot-celebration--box.is-playing .ck-mc__arm--right { animation: ck-mc-wave 3.4s ease-in-out both; }
.ck-mascot-celebration--box.is-playing .ck-mc__badge { animation: ck-mc-box-badge 3.4s cubic-bezier(0.3, 1.4, 0.5, 1) both; }

/* Repères (3,4 s, 1 % = 34 ms) : 0–0,3 s apparition · 0,5–1,1 s regarde la boîte · 1,1–1,25 s s'accroupit ·
   1,25–1,87 s saut · 2,2–2,65 s coucou · 2,8 s redescend · 2,9–3,2 s rabats · 3,1–3,4 s coche */
@keyframes ck-mc-box-in {
  0% { opacity: 0; transform: scale(0.6); }
  6% { opacity: 1; transform: scale(1.05); }
  9%, 100% { opacity: 1; transform: scale(1); }
}
/* Horizontal : vitesse constante pendant le vol, comme un vrai saut. */
@keyframes ck-mc-box-x {
  0% { opacity: 0; transform: translateX(-90px); }
  6% { opacity: 1; transform: translateX(-90px); }
  37% { transform: translateX(-90px); }
  52%, 100% { opacity: 1; transform: translateX(0); }
}
/* Vertical : la montée ralentit, la chute accélère (gravité). Au sol, pieds à +42. */
@keyframes ck-mc-box-y {
  0%, 37% { transform: translateY(42px); animation-timing-function: cubic-bezier(0.2, 0.6, 0.4, 1); }
  45% { transform: translateY(-50px); animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.4); }
  55% { transform: translateY(34px); animation-timing-function: cubic-bezier(0.2, 0.6, 0.4, 1); }
  60% { transform: translateY(-6px); animation-timing-function: ease-in-out; }
  64% { transform: translateY(0); }
  78% { transform: translateY(0); animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.4); }
  83%, 100% { transform: translateY(40px); }
}
/* Apparition, penché vers la boîte, s'accroupit, s'étire au décollage, penche en vol, s'écrase à l'arrivée. */
@keyframes ck-mc-box-squash {
  0% { transform: scale(0.6); }
  6% { transform: scale(1.04); }
  9%, 14% { transform: scale(1) rotate(0deg); }
  19%, 28% { transform: rotate(7deg); }
  32% { transform: rotate(0deg) scale(1); }
  36.5% { transform: scale(1.14, 0.82); }
  39% { transform: scale(0.9, 1.12) rotate(4deg); }
  45% { transform: scale(1) rotate(9deg); }
  52% { transform: scale(0.96, 1.05) rotate(2deg); }
  55% { transform: scale(1.1, 0.88) rotate(0deg); }
  59% { transform: scale(0.95, 1.06); }
  64%, 100% { transform: scale(1); }
}
@keyframes ck-mc-ground-shadow {
  0% { opacity: 0; transform: scale(0.6); }
  6%, 36.5% { opacity: 0.12; transform: scale(1); }
  42%, 100% { opacity: 0; transform: scale(0.6); }
}
/* Bras levés pendant le saut (gauche) */
@keyframes ck-mc-box-arm-left {
  0%, 37% { transform: rotate(0deg); }
  41%, 50% { transform: rotate(75deg); }
  56%, 100% { transform: rotate(0deg); }
}
/* Bras levé pendant le saut, puis coucou de la main droite quand la tête dépasse */
@keyframes ck-mc-wave {
  0%, 37% { transform: rotate(0deg); }
  41%, 50% { transform: rotate(-75deg); }
  56%, 63% { transform: rotate(0deg); }
  66% { transform: rotate(-150deg); }
  69% { transform: rotate(-112deg); }
  72% { transform: rotate(-150deg); }
  75% { transform: rotate(-112deg); }
  77% { transform: rotate(-150deg); }
  81%, 100% { transform: rotate(0deg); }
}
/* les pupilles se tournent vers la boîte, puis reviennent face au public une fois dedans */
@keyframes ck-mc-look {
  0%, 12% { transform: translateX(0); }
  16%, 40% { transform: translateX(3.2px); }
  52%, 100% { transform: translateX(0); }
}
/* clignement en regardant la boîte, puis clin d'œil avant de redescendre */
@keyframes ck-mc-box-blink {
  0%, 22% { transform: scaleY(0); }
  24% { transform: scaleY(1); }
  26%, 73% { transform: scaleY(0); }
  75% { transform: scaleY(1); }
  77%, 100% { transform: scaleY(0); }
}
/* les rabats restent ouverts puis se ferment l'un après l'autre */
@keyframes ck-mc-flap-left {
  0%, 84% { transform: rotate(-118deg); }
  89% { transform: rotate(6deg); }
  91%, 100% { transform: rotate(0deg); }
}
@keyframes ck-mc-flap-right {
  0%, 87% { transform: rotate(118deg); }
  92% { transform: rotate(-5deg); }
  94%, 100% { transform: rotate(0deg); }
}
@keyframes ck-mc-box-badge {
  0%, 91% { opacity: 0; transform: scale(0); }
  97% { opacity: 1; transform: scale(1.18); }
  100% { opacity: 1; transform: scale(1); }
}

/* — Variante thanks : saut de base (1,8 s) puis bulle « Merci ! » (2,4 s au total) — */
.ck-mc__bubble { transform-box: fill-box; transform-origin: 10% 100%; }
.ck-mc__bubble-bg { fill: var(--ck-color-paper); stroke: var(--_outline); stroke-width: 3; stroke-linejoin: round; }
.ck-mc__bubble-text { fill: var(--ck-color-cocoa-900); font-family: var(--ck-font-display); font-weight: var(--ck-font-weight-semibold); }
.ck-mc__mouth,
.ck-mc__tongue { transform-box: fill-box; transform-origin: 50% 0; }
.ck-mascot-celebration--thanks.is-playing .ck-mc__bubble { animation: ck-mc-bubble 2.4s cubic-bezier(0.3, 1.4, 0.5, 1) both; }
.ck-mascot-celebration--thanks.is-playing .ck-mc__mouth,
.ck-mascot-celebration--thanks.is-playing .ck-mc__tongue { animation: ck-mc-talk 2.4s ease-in-out both; }
/* la bulle sort juste après l'atterrissage (≈ 1,4 s) */
@keyframes ck-mc-bubble {
  0%, 58% { opacity: 0; transform: scale(0); }
  68% { opacity: 1; transform: scale(1.12); }
  75%, 100% { opacity: 1; transform: scale(1); }
}
/* la bouche s'ouvre deux fois, comme pour dire « mer-ci » */
@keyframes ck-mc-talk {
  0%, 58% { transform: scaleY(1); }
  62% { transform: scaleY(1.6); }
  66% { transform: scaleY(1); }
  70% { transform: scaleY(1.5); }
  75%, 100% { transform: scaleY(1); }
}

/* — Variante fold : 3,2 s (1 % = 32 ms) — le carton est à plat, la mascotte le monte pan par pan —
   0–0,3 s apparition · 0,5–0,8 s fond · 1–1,4 s face avant · 1,4–2 s rabats · 2,3–2,6 s saut de joie · 2,7–3,2 s coche */
.ck-mc__fold-shadow { fill: var(--ck-color-cocoa-900); opacity: 0.12; }
.ck-mc__fold-back { fill: #b8834a; stroke: var(--_outline); stroke-width: 3.5; stroke-linejoin: round; transform-box: fill-box; transform-origin: 50% 100%; }
.ck-mc__fold-front { transform-box: fill-box; transform-origin: 50% 100%; }

.ck-mascot-celebration--fold.is-playing .ck-mc__mascot { animation: ck-mc-fold-in 3.2s ease-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__hop { animation: ck-mc-fold-hop 3.2s both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__squash { animation: ck-mc-fold-squash 3.2s ease-in-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__look { animation: ck-mc-fold-look 3.2s ease-in-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__lid { animation: ck-mc-fold-blink 3.2s linear both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__arm--left { animation: ck-mc-fold-arm-left 3.2s ease-in-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__arm--right { animation: ck-mc-fold-arm-right 3.2s ease-in-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__fold-back { animation: ck-mc-fold-back 3.2s ease-in-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__fold-front { animation: ck-mc-fold-front 3.2s ease-in-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__flap--left { animation: ck-mc-fold-flap-left 3.2s ease-in-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__flap--right { animation: ck-mc-fold-flap-right 3.2s ease-in-out both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__fold-shadow { animation: ck-mc-fold-shadow 3.2s both; }
.ck-mascot-celebration--fold.is-playing .ck-mc__badge { animation: ck-mc-fold-badge 3.2s cubic-bezier(0.3, 1.4, 0.5, 1) both; }

@keyframes ck-mc-fold-in {
  0% { opacity: 0; }
  6%, 100% { opacity: 1; }
}
/* petit saut à chaque pan relevé, puis un saut de joie (montée qui ralentit, chute qui accélère) */
@keyframes ck-mc-fold-hop {
  0%, 15% { transform: translateY(0); animation-timing-function: cubic-bezier(0.2, 0.6, 0.4, 1); }
  18% { transform: translateY(-8px); animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.4); }
  21%, 32% { transform: translateY(0); animation-timing-function: cubic-bezier(0.2, 0.6, 0.4, 1); }
  35% { transform: translateY(-8px); animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.4); }
  38%, 73% { transform: translateY(0); animation-timing-function: cubic-bezier(0.2, 0.6, 0.4, 1); }
  78% { transform: translateY(-20px); animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.4); }
  83%, 100% { transform: translateY(0); }
}
@keyframes ck-mc-fold-squash {
  0% { transform: scale(0.6); }
  6% { transform: scale(1.04); }
  9%, 13% { transform: scale(1); }
  15% { transform: scale(1.06, 0.92); }
  17% { transform: scale(0.96, 1.05); }
  21% { transform: scale(1.04, 0.95); }
  24%, 30% { transform: scale(1); }
  32% { transform: scale(1.06, 0.92); }
  34% { transform: scale(0.96, 1.05); }
  38% { transform: scale(1.04, 0.95); }
  41%, 70% { transform: scale(1); }
  73% { transform: scale(1.1, 0.86); }
  76% { transform: scale(0.93, 1.08); }
  83% { transform: scale(1.08, 0.9); }
  87%, 100% { transform: scale(1); }
}
/* regarde le carton pendant le montage, puis le public */
@keyframes ck-mc-fold-look {
  0%, 8% { transform: translateX(0); }
  12%, 66% { transform: translateX(3.2px); }
  72%, 100% { transform: translateX(0); }
}
@keyframes ck-mc-fold-blink {
  0%, 44% { transform: scaleY(0); }
  46% { transform: scaleY(1); }
  48%, 100% { transform: scaleY(0); }
}
/* bras côté boîte : un geste par pan (fond, face, rabats), puis les deux bras levés de joie */
@keyframes ck-mc-fold-arm-right {
  0%, 12% { transform: rotate(0deg); }
  16%, 20% { transform: rotate(-105deg); }
  25%, 29% { transform: rotate(0deg); }
  33%, 37% { transform: rotate(-105deg); }
  42%, 46% { transform: rotate(0deg); }
  50% { transform: rotate(-125deg); }
  54% { transform: rotate(-90deg); }
  58% { transform: rotate(-125deg); }
  63%, 71% { transform: rotate(0deg); }
  75%, 81% { transform: rotate(-140deg); }
  87%, 100% { transform: rotate(0deg); }
}
@keyframes ck-mc-fold-arm-left {
  0%, 71% { transform: rotate(0deg); }
  75%, 81% { transform: rotate(140deg); }
  87%, 100% { transform: rotate(0deg); }
}
/* carton à plat (pan couché = très écrasé) → le fond se relève, puis la face avant */
@keyframes ck-mc-fold-back {
  0%, 16% { transform: scaleY(0.07); }
  23% { transform: scaleY(1.06); }
  26%, 100% { transform: scaleY(1); }
}
@keyframes ck-mc-fold-front {
  0%, 33% { transform: scaleY(0.07); }
  40% { transform: scaleY(1.06); }
  43%, 100% { transform: scaleY(1); }
}
/* rabats : apparaissent à plat vers l'extérieur, puis se ferment l'un après l'autre */
@keyframes ck-mc-fold-flap-left {
  0%, 42% { opacity: 0; transform: rotate(-180deg); }
  44%, 48% { opacity: 1; transform: rotate(-180deg); }
  55% { transform: rotate(6deg); }
  58%, 100% { opacity: 1; transform: rotate(0deg); }
}
@keyframes ck-mc-fold-flap-right {
  0%, 44% { opacity: 0; transform: rotate(180deg); }
  46%, 54% { opacity: 1; transform: rotate(180deg); }
  61% { transform: rotate(-5deg); }
  64%, 100% { opacity: 1; transform: rotate(0deg); }
}
@keyframes ck-mc-fold-shadow {
  0% { opacity: 0; }
  6%, 74% { opacity: 0.12; }
  78% { opacity: 0.05; }
  83%, 100% { opacity: 0.12; }
}
@keyframes ck-mc-fold-badge {
  0%, 84% { opacity: 0; transform: scale(0); }
  93% { opacity: 1; transform: scale(1.18); }
  100% { opacity: 1; transform: scale(1); }
}

/* Respiration très légère après l'animation (option loopIdle) */
.is-idle .ck-mc__breathe { animation: ck-mc-breathe 3s ease-in-out infinite; }
@keyframes ck-mc-breathe {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}

@media (prefers-reduced-motion: reduce) {
  .ck-mascot-celebration *,
  .ck-mascot-celebration *::before { animation: none !important; }
}
</style>
