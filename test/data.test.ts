import { describe, expect, it } from 'vitest'
import { serviceGroups } from '../app/data/services'
import { legalNavigation, primaryNavigation } from '../app/data/navigation'
import { offices } from '../app/data/contact'
import { tasks } from '../app/data/tasks'
import { directorates } from '../app/data/about'
import { partners } from '../app/data/partners'
import { EPASS_URL } from '../app/data/links'
import { noticeCategoryOrder } from '../app/types/notice'
import en from '../i18n/locales/en.json'

type Json = { [key: string]: Json } | string | string[]

function resolve(path: string): Json | undefined {
  return path.split('.').reduce<Json | undefined>((acc, key) => {
    if (acc && typeof acc === 'object' && !Array.isArray(acc)) return acc[key]
    return undefined
  }, en as Json)
}

const services = serviceGroups.flatMap((group) => group.services)

const keys: string[] = [
  ...serviceGroups.flatMap((group) => [
    group.titleKey,
    group.descriptionKey,
    ...group.services.flatMap((service) => [
      service.nameKey,
      service.summaryKey,
      ...(service.platformKey ? [service.platformKey] : []),
      ...(service.actionKey ? [service.actionKey] : []),
    ]),
  ]),
  ...primaryNavigation.map((item) => item.key),
  ...legalNavigation.map((item) => item.key),
  ...offices.flatMap((office) => [office.nameKey, office.addressKey, office.hoursKey]),
  ...noticeCategoryOrder.map((category) => `notices.categories.${category}`),
  ...tasks.flatMap((task) => [task.labelKey, task.descriptionKey]),
  ...directorates.flatMap((directorate) => [directorate.nameKey, directorate.descriptionKey]),
  ...partners.flatMap((partner) => [partner.nameKey, partner.descriptionKey]),
]

describe('data i18n keys', () => {
  it('resolves every referenced key', () => {
    expect(keys.filter((key) => resolve(key) === undefined)).toEqual([])
  })
})

describe('service catalogue', () => {
  it('has unique ids', () => {
    const ids = services.map((service) => service.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('points every available service at a route or URL, and no planned service anywhere', () => {
    for (const service of services) {
      if (service.planned) {
        expect(service.to ?? service.href, service.id).toBeUndefined()
      } else {
        expect(Boolean(service.to ?? service.href), service.id).toBe(true)
      }
    }
  })

  it('lists the ePass 42 platform services individually', () => {
    const ids = services.map((service) => service.id)
    expect(ids).toEqual(expect.arrayContaining(['csca', 'dsc', 'pkd', 'sltd']))
    for (const id of ['csca', 'dsc', 'pkd', 'sltd']) {
      const service = services.find((item) => item.id === id)
      expect(service?.planned, id).not.toBe(true)
      expect(service?.platformKey, id).toBe('platforms.epass42')
    }
  })

  it('gives every available service an action label', () => {
    for (const service of services) {
      if (!service.planned) expect(service.actionKey, service.id).toBeTruthy()
    }
  })

  it('makes the delivery service available through the ePass 42 platform', () => {
    const delivery = services.find((service) => service.id === 'card-delivery')
    expect(delivery?.planned).not.toBe(true)
    expect(delivery?.href).toBe(EPASS_URL)
    expect(delivery?.platformKey).toBe('platforms.epass42')
  })
})

describe('task shortcuts', () => {
  it('focuses an available service when linking into the catalogue', () => {
    for (const task of tasks) {
      const focus = new URL(task.to, 'https://nia.gov.dn42').searchParams.get('focus')
      if (!focus) continue
      const service = services.find((item) => item.id === focus)
      expect(service, task.id).toBeDefined()
      expect(service?.planned, task.id).not.toBe(true)
    }
  })
})
