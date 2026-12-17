<script setup lang="ts">
import {
  NButton,
  NCard,
  NCollapse,
  NCollapseItem,
  NDivider,
  NEmpty,
  NFlex,
  NGi,
  NGrid,
  NIcon,
  NInput,
  NList,
  NListItem,
  NP,
  NSelect,
  NSpace,
  NTag,
  NText,
} from 'naive-ui'
import { ExternalLink, Search } from '@lucide/vue'
import { partners } from '~/data/partners'
import { serviceGroups } from '~/data/services'
import type { Service } from '~/data/services'

const { t } = useI18n()
const route = useRoute()

const search = ref('')
const activeGroup = ref('all')
const highlightId = ref<string | null>(null)

const faqKeys = ['apply', 'verify', 'delivery'] as const

const availableGroups = computed(() =>
  serviceGroups
    .map((group) => ({
      ...group,
      services: group.services.filter((service) => !service.planned),
    }))
    .filter((group) => group.services.length > 0),
)

const plannedServices = computed(() =>
  serviceGroups.flatMap((group) => group.services.filter((service) => service.planned)),
)

const groupOptions = computed(() => [
  { label: t('services.allGroups'), value: 'all' },
  ...availableGroups.value.map((group) => ({ label: t(group.titleKey), value: group.id })),
])

const hasFilters = computed(
  () => search.value.trim() !== '' || activeGroup.value !== 'all' || highlightId.value !== null,
)

/** Keep the task shortcut's target visible and marked when arriving with `?focus=`. */
function applyFocus(id: unknown): void {
  highlightId.value = null
  if (typeof id !== 'string') return
  const group = availableGroups.value.find((item) =>
    item.services.some((service) => service.id === id),
  )
  if (!group) return
  activeGroup.value = group.id
  search.value = ''
  highlightId.value = id
}

watch(
  () => route.query.focus,
  (focus) => {
    if (focus === undefined) {
      highlightId.value = null
      activeGroup.value = 'all'
      search.value = ''
      return
    }
    applyFocus(focus)
  },
  { immediate: true },
)

function matchesSearch(service: Service): boolean {
  const query = search.value.trim().toLocaleLowerCase()
  if (!query) return true
  return [
    t(service.nameKey),
    t(service.summaryKey),
    service.platformKey ? t(service.platformKey) : '',
    service.id,
  ]
    .join(' ')
    .toLocaleLowerCase()
    .includes(query)
}

const filteredGroups = computed(() =>
  availableGroups.value
    .filter((group) => activeGroup.value === 'all' || group.id === activeGroup.value)
    .map((group) => ({
      ...group,
      services: group.services.filter((service) => matchesSearch(service)),
    }))
    .filter((group) => group.services.length > 0),
)

function clearFilters(): void {
  search.value = ''
  activeGroup.value = 'all'
  highlightId.value = null
  if (route.query.focus !== undefined) {
    const query = { ...route.query }
    delete query.focus
    void navigateTo({ path: route.path, query }, { replace: true })
  }
}

usePageSeo({
  title: () => t('pages.services.title'),
  description: () => t('pages.services.description'),
})
</script>

<template>
  <AppContainer class="nia-page">
    <NSpace vertical :size="32">
      <PageHeader
        :title="$t('pages.services.title')"
        :subtitle="$t('pages.services.description')"
      />

      <section>
        <NSpace vertical :size="20">
          <SectionHeading :title="$t('services.availableTitle')" />

          <NFlex :wrap="true" :size="12" align="center">
            <NInput
              v-model:value="search"
              clearable
              :placeholder="$t('services.searchLabel')"
              :input-props="{ 'aria-label': $t('services.searchLabel') }"
              style="flex: 1 1 260px"
            >
              <template #prefix>
                <NIcon><Search /></NIcon>
              </template>
            </NInput>
            <NSelect
              v-model:value="activeGroup"
              :options="groupOptions"
              :input-props="{ 'aria-label': $t('services.groupFilterLabel') }"
              style="flex: 0 1 230px"
            />
            <NButton v-if="hasFilters" secondary @click="clearFilters">
              {{ $t('services.clearFilters') }}
            </NButton>
          </NFlex>

          <NSpace v-if="filteredGroups.length > 0" vertical :size="32">
            <section v-for="group in filteredGroups" :key="group.id">
              <NSpace vertical :size="12">
                <SectionHeading
                  :title="t(group.titleKey)"
                  :description="t(group.descriptionKey)"
                  :level="3"
                />
                <NGrid
                  :cols="group.services.length === 2 ? 2 : 3"
                  :x-gap="16"
                  :y-gap="16"
                  item-responsive
                  responsive="screen"
                >
                  <NGi
                    v-for="service in group.services"
                    :key="service.id"
                    :span="group.services.length === 2 ? '2 s:2 m:1' : '3 s:3 m:1'"
                  >
                    <ServiceCard :service="service" :highlighted="service.id === highlightId" />
                  </NGi>
                </NGrid>
              </NSpace>
            </section>
          </NSpace>

          <NEmpty v-else :description="$t('services.noResultsDescription')">
            <template #extra>
              <NButton secondary @click="clearFilters">{{ $t('services.clearFilters') }}</NButton>
            </template>
          </NEmpty>

          <NP depth="3">{{ $t('services.availableNote') }}</NP>
        </NSpace>
      </section>

      <NCard :title="$t('services.helpTitle')">
        <NP depth="2">{{ $t('services.helpBody') }}</NP>
        <template #action>
          <NSpace :size="16" :wrap="true" align="center">
            <NButton text type="primary" tag="a" href="#services-faq">
              {{ $t('services.helpFaq') }}
            </NButton>
            <NuxtLink to="/contact" class="nia-text-link">
              <NText type="primary">{{ $t('services.helpContact') }}</NText>
            </NuxtLink>
          </NSpace>
        </template>
      </NCard>

      <NDivider style="margin: 0" />

      <section>
        <NSpace vertical :size="20">
          <SectionHeading
            :title="$t('services.plannedSectionTitle')"
            :description="$t('services.plannedSectionDescription')"
          />
          <NList bordered>
            <NListItem v-for="service in plannedServices" :key="service.id">
              <NSpace align="center" :size="12">
                <NIcon size="22"><component :is="service.icon" /></NIcon>
                <div>
                  <NSpace align="center" :size="8">
                    <NText strong>{{ t(service.nameKey) }}</NText>
                    <NTag size="small" type="warning">{{ $t('services.planned') }}</NTag>
                  </NSpace>
                  <NText depth="2" style="display: block">{{ t(service.summaryKey) }}</NText>
                </div>
              </NSpace>
            </NListItem>
          </NList>
        </NSpace>
      </section>

      <NDivider style="margin: 0" />

      <section>
        <NSpace vertical :size="20">
          <SectionHeading :title="$t('partners.title')" :description="$t('partners.description')" />
          <NGrid :cols="2" :x-gap="16" :y-gap="16" item-responsive responsive="screen">
            <NGi v-for="partner in partners" :key="partner.id" span="2 s:2 m:1">
              <NCard>
                <NSpace vertical :size="8">
                  <NSpace align="center" :size="12">
                    <NIcon size="22"><component :is="partner.icon" /></NIcon>
                    <NText strong class="nia-card-title">{{ t(partner.nameKey) }}</NText>
                  </NSpace>
                  <NP depth="2">{{ t(partner.descriptionKey) }}</NP>
                </NSpace>
                <template #action>
                  <NButton
                    tag="a"
                    text
                    type="primary"
                    :href="partner.url"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ $t('partners.orderCta') }}
                    <span class="nia-sr-only"> ({{ $t('common.opensInNewTab') }})</span>
                    <template #icon>
                      <NIcon><ExternalLink /></NIcon>
                    </template>
                  </NButton>
                </template>
              </NCard>
            </NGi>
          </NGrid>
        </NSpace>
      </section>

      <NDivider style="margin: 0" />

      <section id="services-faq">
        <NSpace vertical :size="20">
          <SectionHeading :title="$t('services.faqTitle')" />
          <NCollapse accordion>
            <NCollapseItem v-for="key in faqKeys" :key="key" :title="$t(`services.faq.${key}.q`)">
              {{ $t(`services.faq.${key}.a`) }}
            </NCollapseItem>
          </NCollapse>
        </NSpace>
      </section>
    </NSpace>
  </AppContainer>
</template>
