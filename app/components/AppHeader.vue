<script setup lang="ts">
import { NButton, NDrawer, NDrawerContent, NDropdown, NIcon, NMenu, NSpace } from 'naive-ui'
import type { MenuOption } from 'naive-ui'
import { BookUser, ExternalLink, Languages, Menu as MenuIcon } from '@lucide/vue'
import { computed, h, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { EPASS_URL } from '~/data/links'
import { primaryNavigation } from '~/data/navigation'

const { t, locales, setLocale } = useI18n()
const route = useRoute()
const NuxtLinkComponent = resolveComponent('NuxtLink')

const drawerOpen = ref(false)

const options = computed<MenuOption[]>(() =>
  primaryNavigation.map((item) => ({
    label: t(item.key),
    key: item.to,
    icon: () => h(NIcon, null, { default: () => h(item.icon as never) }),
  })),
)

/** The configured locales, for the language menu. */
const localeOptions = computed(() =>
  (locales.value as { code: string; name?: string }[]).map((item) => ({
    label: item.name ?? item.code,
    key: item.code,
  })),
)

function onLocaleSelect(key: string): void {
  void setLocale(key as 'en' | 'zh')
}

const active = computed(() => {
  const segment = route.path.split('/')[1]
  return segment ? `/${segment}` : '/'
})

function onSelect(key: string): void {
  void navigateTo(key)
}

/**
 * Render each navigation item as a real link, so it can be opened in a new
 * tab and is announced as a link. The menu still handles clicks on the item
 * padding through `@update:value`.
 */
function renderLabel(option: MenuOption) {
  const item = primaryNavigation.find((navItem) => navItem.to === option.key)
  if (!item) return String(option.label ?? '')
  return h(
    NuxtLinkComponent,
    {
      to: item.to,
      onClick: (event: MouseEvent) => event.stopPropagation(),
    },
    { default: () => t(item.key) },
  )
}

watch(
  () => route.fullPath,
  () => {
    drawerOpen.value = false
  },
)

let desktopQuery: MediaQueryList | undefined
function closeDrawerOnDesktop(event: MediaQueryListEvent): void {
  if (event.matches) drawerOpen.value = false
}

onMounted(() => {
  desktopQuery = window.matchMedia('(min-width: 1000px)')
  desktopQuery.addEventListener('change', closeDrawerOnDesktop)
})

onBeforeUnmount(() => {
  desktopQuery?.removeEventListener('change', closeDrawerOnDesktop)
})
</script>

<template>
  <header class="nia-header">
    <AppContainer class="nia-header-inner">
      <NuxtLink to="/" class="nia-brand">
        <NIcon size="26"><BookUser /></NIcon>
        <span class="nia-brand-text">
          <span class="nia-brand-name"
            >{{ $t('site.shortName')
            }}<span class="nia-brand-domain">{{ $t('site.domain') }}</span></span
          >
          <span class="nia-brand-authority">{{ $t('site.name') }}</span>
        </span>
      </NuxtLink>

      <nav :aria-label="$t('common.navigation')" class="nia-desktop-nav">
        <NMenu
          mode="horizontal"
          :options="options"
          :value="active"
          :render-label="renderLabel"
          class="nia-menu"
          @update:value="onSelect"
        />
      </nav>

      <NSpace class="nia-header-actions" align="center" :size="4">
        <NDropdown :options="localeOptions" @select="(key) => onLocaleSelect(String(key))">
          <NButton quaternary circle :aria-label="$t('common.language')">
            <template #icon>
              <NIcon><Languages /></NIcon>
            </template>
          </NButton>
        </NDropdown>
        <ThemeToggle />
        <NButton
          secondary
          size="small"
          class="nia-menu-button"
          :aria-label="$t('common.menu')"
          :aria-expanded="drawerOpen"
          @click="drawerOpen = true"
        >
          <template #icon>
            <NIcon><MenuIcon /></NIcon>
          </template>
          <span class="nia-menu-label">{{ $t('common.menu') }}</span>
        </NButton>
      </NSpace>
    </AppContainer>
  </header>

  <NDrawer v-model:show="drawerOpen" placement="left" width="min(320px, 85vw)">
    <NDrawerContent :title="$t('common.menu')" closable>
      <NMenu
        mode="vertical"
        size="large"
        :options="options"
        :value="active"
        :render-label="renderLabel"
        @update:value="onSelect"
      />
      <template #footer>
        <NButton
          tag="a"
          type="primary"
          secondary
          block
          :href="EPASS_URL"
          target="_blank"
          rel="noopener noreferrer"
        >
          <template #icon>
            <NIcon><ExternalLink /></NIcon>
          </template>
          {{ $t('home.ctaEpass') }}
          <span class="nia-sr-only"> ({{ $t('common.opensInNewTab') }})</span>
        </NButton>
      </template>
    </NDrawerContent>
  </NDrawer>
</template>

<style scoped>
.nia-header {
  border-bottom: 1px solid var(--nia-hairline);
}
.nia-header-inner {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 16px;
  padding-top: 8px;
  padding-bottom: 8px;
  min-height: 64px;
}
.nia-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}
.nia-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.nia-brand-name {
  font-weight: 700;
  font-size: 18px;
}
.nia-brand-domain {
  font-weight: 500;
  opacity: 0.75;
}
.nia-brand-authority {
  font-size: 12px;
  opacity: 0.85;
  white-space: nowrap;
}
.nia-desktop-nav {
  flex: 1;
  min-width: 0;
}
.nia-menu {
  min-width: 0;
}
.nia-header-actions {
  margin-left: auto;
  flex-shrink: 0;
}
.nia-menu-button {
  display: none;
}

/* On narrow screens the navigation moves into a labelled drawer. */
@media (max-width: 999.98px) {
  .nia-desktop-nav {
    display: none;
  }
  .nia-menu-button {
    display: inline-flex;
  }
}

/* On narrow screens keep only the short name; the full name is long. */
@media (max-width: 520px) {
  .nia-brand-authority {
    display: none;
  }
}

@media (max-width: 360px) {
  .nia-menu-label {
    display: none;
  }
}
</style>
