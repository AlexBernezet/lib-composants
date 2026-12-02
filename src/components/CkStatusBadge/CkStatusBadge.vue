<script setup lang="ts">
import { computed } from 'vue'
import type { OrderStatus } from '../../types'
import { ORDER_STATUS } from '../../utils/order-status'
import CkBadge from '../CkBadge/CkBadge.vue'

export interface CkStatusBadgeProps {
  status: OrderStatus
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<CkStatusBadgeProps>(), { size: 'sm' })

const meta = computed(() => ORDER_STATUS[props.status])
</script>

<template>
  <CkBadge :tone="meta.tone" :size="size" dot>{{ meta.label }}</CkBadge>
</template>
