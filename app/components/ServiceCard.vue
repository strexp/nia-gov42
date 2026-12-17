<script setup lang="ts">
import { NButton, NCard, NIcon, NP, NSpace, NTag, NText } from 'naive-ui'
import { ArrowRight, ExternalLink } from '@lucide/vue'
import type { Service } from '~/data/services'

const props = defineProps<{ service: Service; highlighted?: boolean }>()

const { t } = useI18n()

const available = computed(() => !props.service.planned)
const external = computed(() => Boolean(props.service.href))
const target = computed(() => props.service.to ?? props.service.href ?? '')
const actionKey = computed(() => props.service.actionKey ?? 'services.openService')
</script>

<template>
  <NCard :hoverable="available" class="nia-card">
    <NSpace vertical :size="12" align="start">
      <NIcon size="28"><component :is="service.icon" /></NIcon>
      <NText strong class="nia-card-title">{{ t(service.nameKey) }}</NText>
      <NSpace :size="6" :wrap="true">
        <NTag v-if="highlighted" size="small" type="primary">
          {{ $t('services.selected') }}
        </NTag>
        <NTag v-if="service.planned" size="small" type="warning">
          {{ $t('services.planned') }}
        </NTag>
        <NTag v-else size="small" :type="service.public ? 'success' : 'info'">
          {{ service.public ? $t('services.public') : $t('services.signInRequired') }}
        </NTag>
        <NTag v-if="service.platformKey" size="small" :bordered="false">
          {{ t(service.platformKey) }}
        </NTag>
      </NSpace>
      <NP depth="2">{{ t(service.summaryKey) }}</NP>
    </NSpace>
    <template #action>
      <NButton
        v-if="available"
        tag="a"
        secondary
        type="primary"
        size="small"
        :href="target"
        :target="external ? '_blank' : undefined"
        :rel="external ? 'noopener noreferrer' : undefined"
      >
        <template #icon>
          <NIcon><ExternalLink v-if="external" /><ArrowRight v-else /></NIcon>
        </template>
        {{ t(actionKey) }}
        <span v-if="external" class="nia-sr-only"> ({{ $t('common.opensInNewTab') }})</span>
      </NButton>
      <NText v-else depth="3">{{ $t('services.plannedNote') }}</NText>
    </template>
  </NCard>
</template>

<style scoped>
.nia-card {
  height: 100%;
}
</style>
