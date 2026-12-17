<script setup lang="ts">
import { NCard, NIcon, NP, NSpace, NTag, NText, NTime } from 'naive-ui'
import { ArrowRight, Megaphone, ShieldAlert, Sparkles } from '@lucide/vue'
import type { Component } from 'vue'
import type { NoticeCardData, NoticeCategory } from '~/types/notice'
import { noticeIdFromStem } from '~/utils/notice'

defineProps<{ notice: NoticeCardData; compact?: boolean }>()

const { t } = useI18n()

const meta: Record<NoticeCategory, { type: 'info' | 'success' | 'warning'; icon: Component }> = {
  announcement: { type: 'info', icon: Megaphone },
  service: { type: 'success', icon: Sparkles },
  security: { type: 'warning', icon: ShieldAlert },
}
</script>

<template>
  <NuxtLink :to="`/notices/${noticeIdFromStem(notice.stem)}`" class="nia-notice-link">
    <NCard hoverable class="nia-notice-card">
      <NSpace vertical :size="12">
        <NSpace justify="space-between" align="center" :wrap="false">
          <NTag size="small" :type="meta[notice.category].type" :bordered="false">
            <NIcon style="margin-right: 4px">
              <component :is="meta[notice.category].icon" />
            </NIcon>
            {{ t(`notices.categories.${notice.category}`) }}
          </NTag>
          <NText depth="3">
            <NTime :time="new Date(notice.date)" type="date" />
          </NText>
        </NSpace>
        <NText strong class="nia-card-title">
          {{ notice.title }}
        </NText>
        <NP v-if="!compact" depth="2">{{ notice.summary }}</NP>
        <NText type="primary" class="nia-text-link">
          {{ $t('notices.readMore') }}
          <NIcon size="16"><ArrowRight /></NIcon>
        </NText>
      </NSpace>
    </NCard>
  </NuxtLink>
</template>

<style scoped>
.nia-notice-link {
  display: block;
  height: 100%;
}
.nia-notice-card {
  height: 100%;
}
</style>
