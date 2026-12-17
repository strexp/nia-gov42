<script setup lang="ts">
import { NH1, NP, NSpace } from 'naive-ui'

defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
  <NSpace vertical :size="8">
    <NH1>{{ title }}</NH1>
    <NP v-if="subtitle" depth="2">{{ subtitle }}</NP>
  </NSpace>
</template>
