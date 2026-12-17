<script setup lang="ts">
import { NButton, NEmpty, NGi, NGrid, NSpace } from 'naive-ui'
import { noticeCategoryOrder } from '~/types/notice'
import type { NoticeCategory } from '~/types/notice'

const { t } = useI18n()

usePageSeo({
  title: () => t('pages.notices.title'),
  description: () => t('pages.notices.description'),
})

const { data } = await useNoticeList()
const notices = computed(() => data.value ?? [])

const activeCategory = ref<NoticeCategory | 'all'>('all')

const categories = computed<(NoticeCategory | 'all')[]>(() => [
  'all',
  ...noticeCategoryOrder.filter((category) =>
    notices.value.some((notice) => notice.category === category),
  ),
])
const filteredNotices = computed(() =>
  activeCategory.value === 'all'
    ? notices.value
    : notices.value.filter((notice) => notice.category === activeCategory.value),
)

function categoryLabel(category: NoticeCategory | 'all'): string {
  return category === 'all' ? t('notices.allCategories') : t(`notices.categories.${category}`)
}
</script>

<template>
  <AppContainer class="nia-page">
    <NSpace vertical :size="32">
      <PageHeader :title="$t('pages.notices.title')" :subtitle="$t('pages.notices.description')" />

      <NSpace vertical :size="20">
        <NSpace
          :size="8"
          :wrap="true"
          align="center"
          role="group"
          :aria-label="$t('notices.filterLabel')"
        >
          <NButton
            v-for="category in categories"
            :key="category"
            size="small"
            :type="activeCategory === category ? 'primary' : 'default'"
            :secondary="activeCategory !== category"
            :aria-pressed="activeCategory === category"
            @click="activeCategory = category"
          >
            {{ categoryLabel(category) }}
          </NButton>
        </NSpace>

        <NGrid
          v-if="filteredNotices.length > 0"
          :cols="2"
          :x-gap="16"
          :y-gap="16"
          item-responsive
          responsive="screen"
        >
          <NGi v-for="notice in filteredNotices" :key="notice.stem" span="2 s:2 m:1">
            <NoticeCard :notice="notice" />
          </NGi>
        </NGrid>
        <NEmpty v-else :description="$t('notices.emptyCategory')" />
      </NSpace>
    </NSpace>
  </AppContainer>
</template>
