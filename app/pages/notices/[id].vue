<script setup lang="ts">
import {
  NBreadcrumb,
  NBreadcrumbItem,
  NDivider,
  NH2,
  NIcon,
  NList,
  NListItem,
  NSpace,
  NTag,
  NText,
  NTime,
} from 'naive-ui'
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import type { NoticeCategory } from '~/types/notice'
import { serviceGroups } from '~/data/services'
import { noticeStem } from '~/utils/notice'

const { t, locale } = useI18n()
const route = useRoute()
const id = computed(() => String(route.params.id))

const collection = useNoticeCollection()
const { data: notice } = await useAsyncData(
  () => `notice-${locale.value}-${id.value}`,
  () =>
    queryCollection(collection.value)
      .where('stem', '=', noticeStem(locale.value, id.value))
      .first(),
)

if (!notice.value) {
  throw createError({ statusCode: 404, statusMessage: 'Notice not found', fatal: true })
}

const title = computed(() => notice.value?.title ?? '')
const summary = computed(() => notice.value?.summary ?? '')

const categoryType: Record<NoticeCategory, 'info' | 'success' | 'warning'> = {
  announcement: 'info',
  service: 'success',
  security: 'warning',
}

const relatedServices = computed(() => {
  const related = new Set(notice.value?.relatedServiceIds ?? [])
  return serviceGroups
    .flatMap((group) => group.services)
    .filter((service) => !service.planned && related.has(service.id))
})

usePageSeo({
  title: () => title.value,
  description: () => summary.value,
})
</script>

<template>
  <AppContainer v-if="notice" class="nia-page">
    <NSpace vertical :size="24">
      <NBreadcrumb>
        <NBreadcrumbItem>
          <NuxtLink to="/">{{ $t('nav.home') }}</NuxtLink>
        </NBreadcrumbItem>
        <NBreadcrumbItem>
          <NuxtLink to="/notices">{{ $t('nav.notices') }}</NuxtLink>
        </NBreadcrumbItem>
        <NBreadcrumbItem>{{ $t('notices.detailBreadcrumb') }}</NBreadcrumbItem>
      </NBreadcrumb>

      <NSpace vertical :size="16">
        <PageHeader :title="title" :subtitle="summary" />
        <NSpace align="center" :size="12" :wrap="true">
          <NTag size="small" :type="categoryType[notice.category]" :bordered="false">
            {{ t(`notices.categories.${notice.category}`) }}
          </NTag>
          <NText depth="3">
            <NTime :time="new Date(notice.date)" type="date" />
          </NText>
        </NSpace>
      </NSpace>

      <NDivider style="margin: 0" />

      <article>
        <ContentRenderer :value="notice" class="nia-prose" />
      </article>

      <section v-if="relatedServices.length > 0">
        <NSpace vertical :size="16">
          <NH2>{{ $t('notices.relatedServices') }}</NH2>
          <NList bordered>
            <NListItem v-for="service in relatedServices" :key="service.id">
              <NuxtLink :to="`/services?focus=${service.id}`" class="nia-text-link">
                <NIcon size="20"><component :is="service.icon" /></NIcon>
                <NText>{{ t(service.nameKey) }}</NText>
                <NIcon size="16"><ArrowRight /></NIcon>
              </NuxtLink>
            </NListItem>
          </NList>
        </NSpace>
      </section>

      <div>
        <NuxtLink to="/notices" class="nia-text-link">
          <NIcon><ArrowLeft /></NIcon>
          <NText>{{ $t('notices.back') }}</NText>
        </NuxtLink>
      </div>
    </NSpace>
  </AppContainer>
</template>
