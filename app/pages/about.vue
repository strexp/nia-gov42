<script setup lang="ts">
import { NCard, NGrid, NGi, NIcon, NLi, NP, NSpace, NText, NUl } from 'naive-ui'
import { directorates } from '~/data/about'

const { t } = useI18n()

const mandateKeys = [
  'about.mandateItem1',
  'about.mandateItem2',
  'about.mandateItem3',
  'about.mandateItem4',
] as const

usePageSeo({
  title: () => t('pages.about.title'),
  description: () => t('pages.about.description'),
})
</script>

<template>
  <AppContainer class="nia-page">
    <NSpace vertical :size="32">
      <PageHeader :title="$t('pages.about.title')" :subtitle="$t('pages.about.description')" />

      <NP depth="2">{{ $t('about.intro') }}</NP>

      <section>
        <SectionHeading :title="$t('about.missionTitle')" :description="$t('about.mission')" />
      </section>

      <section>
        <NSpace vertical :size="12">
          <SectionHeading :title="$t('about.mandateTitle')" />
          <NUl>
            <NLi v-for="key in mandateKeys" :key="key">{{ $t(key) }}</NLi>
          </NUl>
        </NSpace>
      </section>

      <section>
        <NSpace vertical :size="20">
          <SectionHeading :title="$t('about.directoratesTitle')" />
          <NGrid :cols="2" :x-gap="16" :y-gap="16" item-responsive responsive="screen">
            <NGi v-for="directorate in directorates" :key="directorate.id" span="2 s:2 m:1">
              <NCard>
                <NSpace vertical size="small">
                  <NSpace align="center" :size="8">
                    <NIcon size="22"><component :is="directorate.icon" /></NIcon>
                    <NText strong class="nia-card-title">{{ t(directorate.nameKey) }}</NText>
                  </NSpace>
                  <NP depth="2">{{ t(directorate.descriptionKey) }}</NP>
                </NSpace>
              </NCard>
            </NGi>
          </NGrid>
        </NSpace>
      </section>
    </NSpace>
  </AppContainer>
</template>
