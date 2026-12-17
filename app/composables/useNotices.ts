type NoticeCollectionName = 'notices_en' | 'notices_zh'

/** Selects the content collection matching the active interface language. */
export function useNoticeCollection() {
  const { locale } = useI18n()
  return computed<NoticeCollectionName>(() => (locale.value === 'zh' ? 'notices_zh' : 'notices_en'))
}

/** Loads all notices for the active language, newest first. */
export function useNoticeList() {
  const { locale } = useI18n()
  const collection = useNoticeCollection()

  return useAsyncData(
    () => `notices-${locale.value}`,
    () => queryCollection(collection.value).order('date', 'DESC').all(),
  )
}
