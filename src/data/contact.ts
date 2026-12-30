export const INQUIRY_TYPES = [
  'clojure-engineering',
  'local-web',
  'advisory-audit',
  'general',
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const SOURCE_PAGES = ['home', 'local-web', 'unknown'] as const;

export type SourcePage = (typeof SOURCE_PAGES)[number];
