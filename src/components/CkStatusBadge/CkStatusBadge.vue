<script setup lang="ts">
import { computed } from 'vue'
import type { OrderStatus, Tone } from '../../types'
import { ORDER_STATUS } from '../../utils/order-status'
import CkBadge from '../CkBadge/CkBadge.vue'

/**
 * Badge de statut avec pastille.
 * - Commandes : `status` (pending / ready / collected / cancelled), libellé et ton prédéfinis.
 * - Autres statuts (publication, demandes…) : `tone` + `label` (ou slot), sans `status`.
 */
export interface CkStatusBadgeProps {
  status?: OrderStatus
  /** Ton libre, utilisé sans `status` (ou pour surcharger celui du statut). */
  tone?: Tone
  /** Libellé libre, utilisé sans `status` (ou pour surcharger celui du statut). */
  label?: string
  size?: 'sm' | 'md'
  /** Pastille avant le libellé. */
  dot?: boolean
}

const props = withDefaults(defineProps<CkStatusBadgeProps>(), { size: 'sm', dot: true })
defineSlots<{ default?: () => unknown }>()

const meta = computed(() => (props.status ? ORDER_STATUS[props.status] : undefined))
const tone = computed<Tone>(() => props.tone ?? meta.value?.tone ?? 'neutral')
const label = computed(() => props.label ?? meta.value?.label ?? '')
</script>

<template>
  <CkBadge :tone="tone" :size="size" :dot="dot"><slot>{{ label }}</slot></CkBadge>
</template>
