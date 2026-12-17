import type { GlobalThemeOverrides } from 'naive-ui'

/**
 * Shared typography tokens. Naive UI keeps controls and navigation on the
 * default size; only headings and prose are tuned for the portal's longer text.
 */
export const niaThemeOverrides: GlobalThemeOverrides = {
  common: {
    fontWeightStrong: '600',
  },
  Typography: {
    headerFontSize1: 'clamp(28px, 4vw, 32px)',
    headerFontSize2: 'clamp(20px, 2.8vw, 22px)',
    headerFontSize3: 'clamp(17px, 2.4vw, 18px)',
    headerFontWeight: '600',
    // Headings sit inside NSpace wrappers, so they must not add their own gaps.
    headerMargin1: '0',
    headerMargin2: '0',
    headerMargin3: '0',
    pFontSize: '15px',
    pLineHeight: '1.75',
    pMargin: '0',
    liFontSize: '15px',
    liLineHeight: '1.75',
  },
  Card: {
    // Built-in card headers sit at the same level as the custom card titles.
    titleFontSizeSmall: '16px',
    titleFontSizeMedium: '16px',
    titleFontSizeLarge: '16px',
    titleFontSizeHuge: '16px',
  },
  Divider: {
    // Keep section rules in step with the header and footer hairlines.
    color: 'var(--nia-hairline)',
  },
}
