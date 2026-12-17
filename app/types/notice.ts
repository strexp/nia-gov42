export const noticeCategoryOrder = ['announcement', 'service', 'security'] as const

export type NoticeCategory = (typeof noticeCategoryOrder)[number]

/** The subset of a content document needed by notice cards. */
export interface NoticeCardData {
  stem: string
  title: string
  summary: string
  date: string
  category: NoticeCategory
}
