import { defaultLang, languages, type Langs } from '@/i18n/ui';
import type { AstroGlobal } from 'astro';

const supported = new Set(Object.keys(languages));

function isSupportedLang(value: string | undefined): value is Langs {
  return typeof value === 'string' && supported.has(value);
}

export function parseAcceptLanguage(header: string): string[] {
  return header
    .split(',')
    .map((entry, index) => {
      const parts = entry.trim().split(';');
      const tag = (parts[0] ?? '').trim().toLowerCase();
      if (!tag) return null;

      let q = 1.0;
      for (const param of parts.slice(1)) {
        const [key, value] = param
          .split('=')
          .map((part) => part.trim().toLowerCase());
        if (key === 'q') {
          const parsed = Number.parseFloat(value ?? '');
          if (Number.isNaN(parsed) || parsed < 0 || parsed > 1) {
            return null;
          }
          q = parsed;
        }
      }

      if (q <= 0) return null;

      return {
        code: tag.split('-')[0],
        q,
        index,
      };
    })
    .filter(
      (item): item is { code: string; q: number; index: number } =>
        item !== null,
    )
    .sort((a, b) => b.q - a.q || a.index - b.index)
    .map((item) => item.code);
}

export function resolveLanguage(Astro: AstroGlobal): Langs {
  const pathname = Astro.url.pathname.replace(/\/$/, '');
  const [, urlLang] = pathname.split('/');

  if (isSupportedLang(urlLang)) {
    return urlLang;
  }

  const cookieLang = Astro.cookies.get('site-lang')?.value;
  if (isSupportedLang(cookieLang)) {
    return cookieLang;
  }

  const acceptLang = Astro.request.headers.get('accept-language') || '';
  const preferredLangs = parseAcceptLanguage(acceptLang);
  const headerLang = preferredLangs.find((l) => isSupportedLang(l));

  return headerLang && isSupportedLang(headerLang) ? headerLang : defaultLang;
}
