import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'
import { serviceGroups } from '../app/data/services'
import { noticeCategoryOrder } from '../app/types/notice'
import type { NoticeCategory } from '../app/types/notice'
import { noticeIdFromStem, noticeStem } from '../app/utils/notice'

interface NoticeFile {
  id: string
  title: string
  summary: string
  date: string
  category: NoticeCategory
  relatedServiceIds?: string[]
  body: string
}

const services = serviceGroups.flatMap((group) => group.services)

function readNotices(locale: 'en' | 'zh'): NoticeFile[] {
  const directory = join(process.cwd(), 'content', 'notices', locale)
  return readdirSync(directory)
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const source = readFileSync(join(directory, name), 'utf8')
      const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
      if (!match) throw new Error(`${locale}/${name} has no front matter`)

      const meta = parse(match[1]!) as Record<string, unknown>
      return {
        id: name.slice(0, -'.md'.length),
        title: String(meta.title ?? ''),
        summary: String(meta.summary ?? ''),
        date: String(meta.date ?? ''),
        category: meta.category as NoticeCategory,
        relatedServiceIds: meta.relatedServiceIds as string[] | undefined,
        body: match[2]!.trim(),
      }
    })
}

describe('notice content', () => {
  const content = { en: readNotices('en'), zh: readNotices('zh') }

  it('provides the same notice ids in both languages', () => {
    const ids = (locale: 'en' | 'zh') => content[locale].map((notice) => notice.id).sort()
    expect(ids('zh')).toEqual(ids('en'))
    expect(new Set(ids('en')).size).toBe(ids('en').length)
  })

  it('uses the shared notice schema and links only available services', () => {
    for (const locale of ['en', 'zh'] as const) {
      for (const notice of content[locale]) {
        const label = `${locale}/${notice.id}`
        expect(notice.title, label).not.toBe('')
        expect(notice.summary, label).not.toBe('')
        expect(notice.date, label).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(noticeCategoryOrder, label).toContain(notice.category)
        expect(notice.body, label).not.toBe('')

        for (const id of notice.relatedServiceIds ?? []) {
          const service = services.find((item) => item.id === id)
          expect(service, `${label} -> ${id}`).toBeDefined()
          expect(service?.planned, `${label} -> ${id}`).not.toBe(true)
        }
      }
    }
  })

  it('keeps related service links identical across languages', () => {
    for (const notice of content.en) {
      const translated = content.zh.find((item) => item.id === notice.id)
      expect(translated?.relatedServiceIds ?? [], notice.id).toEqual(notice.relatedServiceIds ?? [])
    }
  })

  it('maps nested collection stems to public notice ids', () => {
    expect(noticeIdFromStem('notices/en/p384')).toBe('p384')
    expect(noticeIdFromStem('notices/zh/p384')).toBe('p384')
    expect(noticeStem('en', 'p384')).toBe('notices/en/p384')
  })
})
