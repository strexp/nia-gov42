<script setup lang="ts">
import { NButton, NCard, NDivider, NGi, NGrid, NH1, NH2, NIcon, NP, NSpace, NText } from 'naive-ui'
import { ArrowRight, ExternalLink } from '@lucide/vue'
import { EPASS_URL } from '~/data/links'
import { tasks } from '~/data/tasks'

const { t } = useI18n()

usePageSeo({
  title: () => t('pages.home.title'),
  description: () => t('pages.home.description'),
})

const { data: notices } = await useNoticeList()
const latestNotices = computed(() => (notices.value ?? []).slice(0, 3))
</script>

<template>
  <AppContainer class="nia-page">
    <NSpace vertical :size="32">
      <header>
        <NSpace vertical :size="24">
          <NSpace vertical :size="8">
            <NText depth="3" class="nia-eyebrow">{{ $t('site.official') }}</NText>
            <NH1>{{ $t('site.name') }}</NH1>
            <NP depth="2">{{ $t('site.tagline') }}</NP>
          </NSpace>
          <NSpace :size="12">
            <NButton tag="a" href="/services" type="primary" size="large">
              {{ $t('home.ctaServices') }}
            </NButton>
            <NButton
              tag="a"
              size="large"
              :href="EPASS_URL"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ $t('home.ctaEpass') }}
              <span class="nia-sr-only"> ({{ $t('common.opensInNewTab') }})</span>
              <template #icon>
                <NIcon><ExternalLink /></NIcon>
              </template>
            </NButton>
          </NSpace>
        </NSpace>
      </header>

      <section>
        <NSpace vertical :size="20">
          <SectionHeading
            :title="$t('home.tasksTitle')"
            :description="$t('home.tasksDescription')"
          />
          <NGrid :cols="3" :x-gap="16" :y-gap="16" item-responsive responsive="screen">
            <NGi v-for="task in tasks" :key="task.id" span="3 s:3 m:1">
              <NuxtLink :to="task.to" class="nia-tile">
                <NCard size="small" hoverable style="height: 100%">
                  <NSpace vertical :size="8">
                    <NSpace align="center" :size="10" :wrap="false">
                      <NIcon size="22"><component :is="task.icon" /></NIcon>
                      <NText strong class="nia-card-title">{{ $t(task.labelKey) }}</NText>
                    </NSpace>
                    <NP depth="2">{{ $t(task.descriptionKey) }}</NP>
                  </NSpace>
                </NCard>
              </NuxtLink>
            </NGi>
          </NGrid>
        </NSpace>
      </section>

      <NDivider style="margin: 0" />

      <section>
        <NSpace vertical :size="20">
          <NSpace justify="space-between" align="center" :wrap="false">
            <NH2>{{ $t('home.noticesTitle') }}</NH2>
            <NuxtLink to="/notices" class="nia-text-link">
              <NText type="primary">{{ $t('home.noticesAll') }}</NText>
              <NIcon size="16"><ArrowRight /></NIcon>
            </NuxtLink>
          </NSpace>
          <NGrid :cols="3" :x-gap="16" :y-gap="16" item-responsive responsive="screen">
            <NGi v-for="notice in latestNotices" :key="notice.stem" span="3 s:3 m:1">
              <NoticeCard :notice="notice" compact />
            </NGi>
          </NGrid>
        </NSpace>
      </section>

      <NDivider style="margin: 0" />

      <section>
        <NSpace vertical :size="20">
          <SectionHeading
            :title="$t('home.aboutTitle')"
            :description="$t('home.aboutDescription')"
          />
          <div>
            <NButton tag="a" href="/about" secondary type="primary">
              {{ $t('home.aboutCta') }}
              <template #icon>
                <NIcon><ArrowRight /></NIcon>
              </template>
            </NButton>
          </div>
        </NSpace>
      </section>
    </NSpace>
  </AppContainer>
</template>

<style scoped>
.nia-eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 12px;
  font-weight: 600;
}
.nia-tile {
  display: block;
  height: 100%;
}
</style>
