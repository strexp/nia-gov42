import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const noticeSchema = z.object({
  title: z.string(),
  summary: z.string(),
  // ISO date, kept as a string so sorting stays stable and locale-neutral.
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.enum(['announcement', 'service', 'security']),
  relatedServiceIds: z.array(z.string()).optional(),
})

export default defineContentConfig({
  collections: {
    notices_en: defineCollection({
      type: 'page',
      source: 'notices/en/*.md',
      schema: noticeSchema,
    }),
    notices_zh: defineCollection({
      type: 'page',
      source: 'notices/zh/*.md',
      schema: noticeSchema,
    }),
  },
})
