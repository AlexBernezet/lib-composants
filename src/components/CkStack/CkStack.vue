<script setup lang="ts">
import { computed } from 'vue'
import type { SpaceToken } from '../../types'
import { space } from '../../utils/format'

export interface CkStackProps {
  as?: string
  direction?: 'vertical' | 'horizontal'
  gap?: SpaceToken
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between'
  wrap?: boolean
}

const props = withDefaults(defineProps<CkStackProps>(), {
  as: 'div',
  direction: 'vertical',
  gap: 4,
})

const justifyMap = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' } as const
const alignMap = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch', baseline: 'baseline' } as const

const style = computed(() => ({
  flexDirection: props.direction === 'horizontal' ? ('row' as const) : ('column' as const),
  gap: space(props.gap),
  alignItems: props.align ? alignMap[props.align] : undefined,
  justifyContent: props.justify ? justifyMap[props.justify] : undefined,
  flexWrap: props.wrap ? ('wrap' as const) : undefined,
}))
</script>

<template>
  <component :is="as" class="ck-stack" :style="style"><slot /></component>
</template>

<style>
.ck-stack { display: flex; }
</style>
