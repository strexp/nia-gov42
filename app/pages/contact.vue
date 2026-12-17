<script setup lang="ts">
import {
  NAlert,
  NA,
  NButton,
  NCard,
  NDescriptions,
  NDescriptionsItem,
  NFlex,
  NGi,
  NGrid,
  NIcon,
  NP,
  NSpace,
  NText,
  useMessage,
} from 'naive-ui'
import { ArrowRight, Copy, Mail, MapPin, Phone } from '@lucide/vue'
import { offices } from '~/data/contact'

const { t } = useI18n()
const message = useMessage()

const email = computed(() => t('contact.email'))

async function copyEmail(): Promise<void> {
  try {
    await navigator.clipboard.writeText(email.value)
    message.success(t('contact.emailCopied'))
  } catch {
    message.error(t('contact.emailCopyFailed'))
  }
}

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`
}

usePageSeo({
  title: () => t('pages.contact.title'),
  description: () => t('pages.contact.description'),
})
</script>

<template>
  <AppContainer class="nia-page">
    <NSpace vertical :size="32">
      <PageHeader :title="$t('pages.contact.title')" :subtitle="$t('pages.contact.description')" />

      <NSpace vertical :size="24">
        <NCard :title="$t('contact.detailsTitle')">
          <NSpace vertical :size="16">
            <NFlex align="center" :size="8" :wrap="true">
              <NIcon size="20"><Mail /></NIcon>
              <NText depth="3">{{ $t('contact.emailLabel') }}</NText>
              <NA :href="`mailto:${email}`">{{ email }}</NA>
              <NButton size="small" secondary @click="copyEmail">
                <template #icon>
                  <NIcon><Copy /></NIcon>
                </template>
                {{ $t('contact.copyEmail') }}
              </NButton>
            </NFlex>
            <NFlex align="center" :size="8" :wrap="true">
              <NIcon size="20"><Phone /></NIcon>
              <NText depth="3">{{ $t('contact.phoneLabel') }}</NText>
              <NA :href="telHref(offices[0]?.phone ?? '')">{{ offices[0]?.phone }}</NA>
            </NFlex>
          </NSpace>
        </NCard>

        <NAlert type="info" :title="$t('contact.appointmentTitle')">
          <NSpace vertical :size="8">
            <NP>{{ $t('contact.appointmentNote') }}</NP>
            <NuxtLink to="/services" class="nia-text-link">
              <NText type="primary">{{ $t('contact.findService') }}</NText>
              <NIcon><ArrowRight /></NIcon>
            </NuxtLink>
          </NSpace>
        </NAlert>

        <section>
          <NSpace vertical :size="20">
            <SectionHeading :title="$t('contact.officesTitle')" />
            <NGrid :cols="2" :x-gap="16" :y-gap="16" item-responsive responsive="screen">
              <NGi v-for="office in offices" :key="office.id" span="2 s:2 m:1">
                <NCard>
                  <template #header>
                    <NSpace align="center" :size="8">
                      <NIcon><MapPin /></NIcon>
                      {{ t(office.nameKey) }}
                    </NSpace>
                  </template>
                  <NDescriptions :column="1" label-placement="top">
                    <NDescriptionsItem :label="$t('contact.addressLabel')">
                      {{ t(office.addressKey) }}
                    </NDescriptionsItem>
                    <NDescriptionsItem :label="$t('contact.phoneLabel')">
                      <NA :href="telHref(office.phone)">{{ office.phone }}</NA>
                    </NDescriptionsItem>
                    <NDescriptionsItem :label="$t('contact.hoursLabel')">
                      {{ t(office.hoursKey) }}
                    </NDescriptionsItem>
                  </NDescriptions>
                </NCard>
              </NGi>
            </NGrid>
          </NSpace>
        </section>
      </NSpace>
    </NSpace>
  </AppContainer>
</template>
