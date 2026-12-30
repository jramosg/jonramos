import type { Langs } from '@/i18n/ui';

/** Slug of the legal notice and privacy policy page in each language. */
export const legalSlugs: Record<Langs, string> = {
  es: 'aviso-legal-privacidad',
  eu: 'lege-oharra-pribatutasuna',
  en: 'legal-privacy',
};

export type LegalAnchor = 'legal-notice' | 'privacy' | 'analytics';

export const legalPath = (lang: Langs, hash?: LegalAnchor) =>
  `/${lang}/${legalSlugs[lang]}${hash ? `#${hash}` : ''}`;

export const legalAlternates = {
  en: legalPath('en'),
  es: legalPath('es'),
  eu: legalPath('eu'),
};
