<script setup lang="ts">
import { NH2, NH3, NP, NSpace } from 'naive-ui'

withDefaults(
  defineProps<{
    title: string
    description?: string
    level?: 2 | 3
  }>(),
  { description: '', level: 2 },
)
</script>

<template>
  <NSpace vertical :size="level === 3 ? 6 : 8">
    <component :is="level === 3 ? NH3 : NH2">{{ title }}</component>
    <NP v-if="description" depth="2">{{ description }}</NP>
  </NSpace>
</template>
