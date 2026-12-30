import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

/**
 * Target files and directories containing public copy and repository docs.
 * Excludes design-system/, pnpm-lock.yaml, license files, and vendor bundles.
 */
const EXPLICIT_FILES = [
  'src/i18n/ui.ts',
  'src/data/localWeb.ts',
  'src/data/contributions.ts',
  'react-email/emails/ContactEmail.tsx',
  'README.md',
  'react-email/readme.md',
];

const SCAN_DIRS = ['src/components', 'src/pages'];

const CODE_EXTENSIONS = new Set(['.astro', '.ts', '.tsx']);

const TITLE_KEY_FILES = new Set(['src/i18n/ui.ts', 'src/data/localWeb.ts']);

const EXCLUDED_PATH_PATTERNS = [
  /^design-system\//,
  /^public\/vendor\//,
  /^node_modules\//,
  /^dist\//,
  /(?:^|\/)pnpm-lock\.yaml$/,
  /(?:^|\/)license(?:\.[^/]+)?$/i,
  /\.license$/i,
];

/**
 * Rule 1: Non-straight typographic punctuation disallowed in public copy.
 */
const NON_STRAIGHT_PUNCTUATION = [
  { char: '\u2014', code: 'U+2014', name: 'em-dash' },
  { char: '\u2013', code: 'U+2013', name: 'en-dash' },
  { char: '\u2018', code: 'U+2018', name: 'left single curly quote' },
  { char: '\u2019', code: 'U+2019', name: 'right single curly quote' },
  { char: '\u201C', code: 'U+201C', name: 'left double curly quote' },
  { char: '\u201D', code: 'U+201D', name: 'right double curly quote' },
  { char: '\u2026', code: 'U+2026', name: 'horizontal ellipsis' },
];

/**
 * Rule 2: Allowed proper nouns, brand names, geographic names, and multi-word
 * proper phrases exempt from sentence-case heading checks.
 */
const ALLOWED_PROPER_PHRASES = [
  'Jon Ramos',
  'San Sebastián',
  'San Sebastian',
  'Donostia-San Sebastián',
  'Donostia-San Sebastian',
  'Basque Country',
  'País Vasco',
  'Euskal Herria',
  'React Email',
  'Open Graph',
  'Google Business Profile',
  'Google Maps',
  'GitHub Actions',
  'Crimson Pro',
  'JetBrains Mono',
  'Norwegian Singles',
  'Besaide Mendizale Elkartea',
  'Laguntza Fisioterapia',
  'Keystatic CMS',
  'COVID-19',
];

const ALLOWED_PROPER_NOUNS = new Set([
  // English first-person pronoun and contractions
  'I',
  "I'm",
  "I've",
  "I'll",
  "I'd",
  // People, brands, tools, languages, and technologies
  'Jon',
  'Ramos',
  'Ubikare',
  'Ubikarerekin',
  'Naiha',
  'Astro',
  'React',
  'Clojure',
  'Clojuren',
  'ClojureScript',
  'Datomic',
  'TypeScript',
  'JavaScript',
  'Python',
  'Node',
  'Docker',
  'GitHub',
  'LinkedIn',
  'Prettier',
  'Leaflet',
  'Keystatic',
  'Lighthouse',
  'Lighthousen',
  'Google',
  'Googlen',
  'Googlek',
  'Googleren',
  'Googlerako',
  'PageSpeed',
  'PageSpeeden',
  'WhatsApp',
  'Instagram',
  'Clojars',
  'Calva',
  'Logseq',
  'Kit',
  'Scittle',
  'Archivo',
  'Resend',
  'Reagent',
  'Newton',
  'Lagrange',
  'Chebyshev',
  'Runge',
  'Kontxa',
  'Besaide',
  'Laguntza',
  // Geographic names and demonyms (including Basque declensions)
  'Gipuzkoa',
  'Gipuzkoan',
  'Gipuzkoako',
  'Donostia',
  'Donostian',
  'Donostiaren',
  'Urnieta',
  'Urnietan',
  'Hernani',
  'Hernanin',
  'Andoain',
  'Andoainen',
  'Lasarte-Oria',
  'Lasarte-Orian',
  'Astigarraga',
  'Astigarragan',
  'Usurbil',
  'Usurbilen',
  'Tolosa',
  'Tolosan',
  'Errenteria',
  'Errenterian',
  'Pasaia',
  'Oiartzun',
  'Lezo',
  'Irun',
  'Irunen',
  'Hondarribia',
  'Hondarribian',
  'Zarautz',
  'Zarautzen',
  'Orio',
  'Villabona',
  'Azpeitia',
  'Beasain',
  'Arrasate',
  'Spain',
  'Spanish',
  'Basque',
  'English',
  'Espainiako',
  'Euskal',
  'Herria',
  'Herrian',
]);

/**
 * Rule 3: Maintainable list of banned AI cliché words and filler phrases
 * across EN, ES, and EU public copy.
 */
const BANNED_AI_CLICHES = [
  // English words & phrases
  { lang: 'en', term: 'delve', pattern: 'delv(?:e|es|ed|ing)' },
  { lang: 'en', term: 'tapestry', pattern: 'tapestr(?:y|ies)' },
  { lang: 'en', term: 'testament', pattern: 'testament' },
  { lang: 'en', term: 'pivotal', pattern: 'pivotal' },
  { lang: 'en', term: 'vibrant', pattern: 'vibrant' },
  { lang: 'en', term: 'foster', pattern: 'foster(?:s|ed|ing)?' },
  { lang: 'en', term: 'showcase', pattern: 'showcas(?:e|es|ed|ing)' },
  { lang: 'en', term: 'underscore', pattern: 'underscor(?:e|es|ed|ing)' },
  { lang: 'en', term: 'realm', pattern: 'realms?' },
  { lang: 'en', term: 'beacon', pattern: 'beacons?' },
  { lang: 'en', term: 'paramount', pattern: 'paramount' },
  { lang: 'en', term: 'embark', pattern: 'embark(?:s|ed|ing)?' },
  { lang: 'en', term: 'unleash', pattern: 'unleash(?:es|ed|ing)?' },
  { lang: 'en', term: 'elevate', pattern: 'elevat(?:e|es|ed|ing)' },
  { lang: 'en', term: 'streamline', pattern: 'streamlin(?:e|es|ed|ing)' },
  { lang: 'en', term: 'leverage', pattern: 'leverag(?:e|es|ed|ing)' },
  { lang: 'en', term: 'utilize', pattern: 'utiliz(?:e|es|ed|ing)' },
  { lang: 'en', term: 'seamless', pattern: 'seamless(?:ly)?' },
  { lang: 'en', term: 'cutting-edge', pattern: 'cutting[-\\s]edge' },
  { lang: 'en', term: 'game-changer', pattern: 'game[-\\s]chang(?:er|ing)' },
  { lang: 'en', term: 'groundbreaking', pattern: 'groundbreaking' },
  { lang: 'en', term: 'revolutionary', pattern: 'revolutionary' },
  { lang: 'en', term: 'empower', pattern: 'empower(?:s|ed|ing)?' },
  { lang: 'en', term: 'synergy', pattern: 'synerg(?:y|ies)' },
  { lang: 'en', term: 'holistic', pattern: 'holistic(?:ally)?' },
  { lang: 'en', term: 'meticulous', pattern: 'meticulous(?:ly)?' },
  { lang: 'en', term: 'spearhead', pattern: 'spearhead(?:s|ed|ing)?' },
  { lang: 'en', term: 'ever-evolving', pattern: 'ever[-\\s]evolving' },
  {
    lang: 'en',
    term: 'it is important to note',
    pattern: 'it\\s+is\\s+important\\s+to\\s+note',
  },
  {
    lang: 'en',
    term: "in today's digital",
    pattern: "in\\s+today's\\s+(?:digital|fast[-\\s]paced)",
  },
  { lang: 'en', term: 'in conclusion', pattern: 'in\\s+conclusion' },
  { lang: 'en', term: 'serves as a', pattern: 'serves\\s+as\\s+a' },
  { lang: 'en', term: 'stands as a', pattern: 'stands\\s+as\\s+a' },
  { lang: 'en', term: 'boasts a', pattern: 'boasts\\s+a' },

  // Spanish words & phrases
  { lang: 'es', term: 'sumergirse', pattern: 'sumergir(?:se|te|nos)?' },
  { lang: 'es', term: 'tapiz', pattern: 'tapiz' },
  { lang: 'es', term: 'testimonio de', pattern: 'testimonio\\s+de' },
  { lang: 'es', term: 'vibrante', pattern: 'vibrantes?' },
  { lang: 'es', term: 'escaparate', pattern: 'escaparates?' },
  { lang: 'es', term: 'primordial', pattern: 'primordiales?' },
  { lang: 'es', term: 'embarcarse', pattern: 'embarcar(?:se|te|nos)?' },
  { lang: 'es', term: 'desatar', pattern: 'desat(?:a|ar|ando)' },
  { lang: 'es', term: 'sin fisuras', pattern: 'sin\\s+fisuras' },
  { lang: 'es', term: 'de vanguardia', pattern: 'de\\s+vanguardia' },
  {
    lang: 'es',
    term: 'revolucionario',
    pattern: 'revolucionari(?:o|a|os|as)',
  },
  { lang: 'es', term: 'empoderar', pattern: 'empoder(?:a|ar|ando)' },
  { lang: 'es', term: 'sinergia', pattern: 'sinergias?' },
  { lang: 'es', term: 'holístico', pattern: 'holístic(?:o|a|os|as)' },
  { lang: 'es', term: 'meticuloso', pattern: 'meticulos(?:o|a|os|as)' },
  {
    lang: 'es',
    term: 'en el mundo actual',
    pattern: 'en\\s+el\\s+mundo\\s+actual',
  },
  {
    lang: 'es',
    term: 'en la era digital',
    pattern: 'en\\s+la\\s+era\\s+digital',
  },
  {
    lang: 'es',
    term: 'cabe destacar que',
    pattern: 'cabe\\s+destacar\\s+que',
  },
  {
    lang: 'es',
    term: 'es importante señalar',
    pattern: 'es\\s+importante\\s+señalar',
  },
  { lang: 'es', term: 'en conclusión', pattern: 'en\\s+conclusión' },
  { lang: 'es', term: 'sirve como un', pattern: 'sirve\\s+como\\s+un(?:a)?' },
  {
    lang: 'es',
    term: 'en constante evolución',
    pattern: 'en\\s+constante\\s+evolución',
  },

  // Basque words & phrases
  { lang: 'eu', term: 'murgildu', pattern: 'murgil(?:du|tzen|tzeko)' },
  { lang: 'eu', term: 'abangoardiako', pattern: 'abangoardiako(?:a|ak)?' },
  { lang: 'eu', term: 'iraultzaile', pattern: 'iraultzaile(?:a|ak)?' },
  { lang: 'eu', term: 'ahalduntze', pattern: 'ahalduntz(?:e|ea|eko)' },
  { lang: 'eu', term: 'sinergia', pattern: 'sinergi(?:a|ak)' },
  { lang: 'eu', term: 'holistiko', pattern: 'holistiko(?:a|ak)?' },
  {
    lang: 'eu',
    term: 'gaur egungo munduan',
    pattern: 'gaur\\s+egungo\\s+munduan',
  },
  { lang: 'eu', term: 'aro digitalean', pattern: 'aro\\s+digitalean' },
  { lang: 'eu', term: 'nabarmentzekoa da', pattern: 'nabarmentzekoa\\s+da' },
  {
    lang: 'eu',
    term: 'garrantzitsua da aipatzea',
    pattern: 'garrantzitsua\\s+da\\s+aipatzea',
  },
  { lang: 'eu', term: 'ondorio gisa', pattern: 'ondorio\\s+gisa' },
  {
    lang: 'eu',
    term: 'etengabeko bilakaeran',
    pattern: 'etengabeko\\s+bilakaeran',
  },
].map((entry) => ({
  ...entry,
  regex: new RegExp(
    `(?<![\\p{L}\\p{N}_-])(?:${entry.pattern})(?![\\p{L}\\p{N}_-])`,
    'giu',
  ),
}));

function toRepoRelative(filePath) {
  return path.relative(ROOT_DIR, filePath).split(path.sep).join('/');
}

function isExcludedPath(relPath) {
  return EXCLUDED_PATH_PATTERNS.some((pattern) => pattern.test(relPath));
}

function walkDir(dirPath) {
  const results = [];
  if (!fs.existsSync(dirPath)) return results;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    const relPath = toRepoRelative(fullPath);
    if (isExcludedPath(relPath)) continue;
    if (entry.isDirectory()) {
      results.push(...walkDir(fullPath));
    } else if (CODE_EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

function collectTargetFiles() {
  const seen = new Set();
  const files = [];

  for (const relPath of EXPLICIT_FILES) {
    if (isExcludedPath(relPath)) continue;
    const absPath = path.join(ROOT_DIR, relPath);
    if (fs.existsSync(absPath) && !seen.has(absPath)) {
      seen.add(absPath);
      files.push(absPath);
    }
  }

  for (const relDir of SCAN_DIRS) {
    for (const absPath of walkDir(path.join(ROOT_DIR, relDir))) {
      if (!seen.has(absPath)) {
        seen.add(absPath);
        files.push(absPath);
      }
    }
  }

  return files.sort();
}

/**
 * Replaces a matched region with spaces while keeping newlines intact so
 * downstream 1-based line numbers remain exact.
 */
function maskPreservingNewlines(text) {
  return text.replace(/[^\n]/g, ' ');
}

function stripUrlsAndInlineCode(text) {
  return text
    .replace(/`[^`]*`/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\b(?:https?|mailto):[^\s'"<>)]+/gi, ' ');
}

function isNonProseString(value) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (/^(?:https?|mailto):/i.test(trimmed)) return true;
  if (/^(?:\.{0,2}\/|@\/)[^\s]+$/.test(trimmed)) return true;
  if (/^#[0-9a-f]{3,8}$/i.test(trimmed)) return true;
  if (/^[a-z0-9_.:/-]+$/i.test(trimmed) && !/\s/.test(trimmed)) {
    // Single-word tokens without spaces might still contain non-straight punct
    // or a single-word cliché; only skip obvious code/path/MIME identifiers.
    if (/[/_.:-]/.test(trimmed)) return true;
  }
  return false;
}

function isTitleKey(key) {
  if (!key) return false;
  return key === 'title' || key.endsWith('.title') || /Title$/.test(key);
}

/**
 * Lightweight JS/TS string-literal extractor.
 * Skips comments (// and /* *\/), import/export specifiers, object property keys,
 * and JSX attribute values, while tracking exact 1-based line numbers and
 * enclosing property keys (for title-key checks).
 */
function extractJsStringLiterals(source, startLine = 1, options = {}) {
  const { isJsx = false } = options;
  const strings = [];
  const len = source.length;
  let i = 0;
  let line = startLine;
  let lastWord = '';
  let lastNonWsChar = '';
  let pendingKey = null;
  let expectingValueForKey = null;
  let inJsxTag = false;
  let jsxAttrAssign = false;

  const peekNextNonWs = (idx) => {
    let j = idx;
    while (j < len && /\s/.test(source[j])) j++;
    return source[j] ?? '';
  };

  while (i < len) {
    const ch = source[i];
    const next = source[i + 1];

    // Newline tracking
    if (ch === '\n') {
      line++;
      i++;
      continue;
    }

    // Line comment
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < len && source[i] !== '\n') i++;
      continue;
    }

    // Block comment
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < len && !(source[i] === '*' && source[i + 1] === '/')) {
        if (source[i] === '\n') line++;
        i++;
      }
      i += 2;
      continue;
    }

    // Regex literal heuristic: `/` after operator/punctuation/keyword
    if (
      ch === '/' &&
      next !== '/' &&
      next !== '*' &&
      !inJsxTag &&
      (lastNonWsChar === '' ||
        '=(,[!:;&|?{}+-~^%<>'.includes(lastNonWsChar) ||
        lastWord === 'return' ||
        lastWord === 'case')
    ) {
      let j = i + 1;
      let inCharClass = false;
      let closed = false;
      while (j < len && source[j] !== '\n') {
        if (source[j] === '\\') {
          j += 2;
          continue;
        }
        if (source[j] === '[') inCharClass = true;
        else if (source[j] === ']') inCharClass = false;
        else if (source[j] === '/' && !inCharClass) {
          closed = true;
          j++;
          while (j < len && /[a-z]/i.test(source[j])) j++;
          break;
        }
        j++;
      }
      if (closed) {
        i = j;
        lastNonWsChar = '/';
        lastWord = '';
        continue;
      }
    }

    // Track JSX open tags so we skip JSX attribute strings like className="..."
    if (isJsx) {
      if (ch === '<' && /[A-Za-z/]/.test(next ?? '')) {
        inJsxTag = true;
        jsxAttrAssign = false;
        i++;
        lastNonWsChar = '<';
        continue;
      }
      if (inJsxTag && ch === '>') {
        inJsxTag = false;
        jsxAttrAssign = false;
        i++;
        lastNonWsChar = '>';
        continue;
      }
    }

    // String literals: '...', "...", `...`
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch;
      const strStartLine = line;
      i++;
      let value = '';
      while (i < len) {
        const c = source[i];
        if (c === '\\') {
          const esc = source[i + 1];
          if (esc === '\n') {
            line++;
            i += 2;
            continue;
          }
          if (esc === 'n') value += '\n';
          else if (esc === 't') value += '\t';
          else if (esc !== undefined) value += esc;
          i += 2;
          continue;
        }
        if (quote === '`' && c === '$' && source[i + 1] === '{') {
          // Skip template interpolation expression ${...}
          i += 2;
          let depth = 1;
          while (i < len && depth > 0) {
            if (source[i] === '\n') line++;
            else if (source[i] === '{') depth++;
            else if (source[i] === '}') depth--;
            i++;
          }
          value += ' ';
          continue;
        }
        if (c === quote) {
          i++;
          break;
        }
        if (c === '\n') line++;
        value += c;
        i++;
      }

      const afterChar = peekNextNonWs(i);
      const isImportPath = lastWord === 'from' || lastWord === 'import';
      const isObjectKey =
        afterChar === ':' &&
        (lastNonWsChar === '{' ||
          lastNonWsChar === ',' ||
          lastNonWsChar === '');
      const isJsxAttr = inJsxTag && jsxAttrAssign;

      if (isObjectKey) {
        pendingKey = value;
      } else if (!isImportPath && !isJsxAttr) {
        strings.push({
          value,
          line: strStartLine,
          key: expectingValueForKey,
        });
        expectingValueForKey = null;
      }

      jsxAttrAssign = false;
      lastNonWsChar = quote;
      lastWord = '';
      continue;
    }

    // Identifiers
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i;
      while (j < len && /[A-Za-z0-9_$]/.test(source[j])) j++;
      const ident = source.slice(i, j);
      const afterChar = peekNextNonWs(j);
      if (
        afterChar === ':' &&
        (lastNonWsChar === '{' || lastNonWsChar === ',' || lastNonWsChar === '')
      ) {
        pendingKey = ident;
      }
      lastWord = ident;
      lastNonWsChar = ident[ident.length - 1];
      i = j;
      continue;
    }

    if (!/\s/.test(ch)) {
      if (ch === ':' && pendingKey !== null) {
        expectingValueForKey = pendingKey;
        pendingKey = null;
      } else if (ch === ',' || ch === ';' || ch === '}') {
        expectingValueForKey = null;
        pendingKey = null;
      }
      if (inJsxTag && ch === '=') {
        jsxAttrAssign = true;
      } else if (inJsxTag && ch !== '=') {
        jsxAttrAssign = false;
      }
      lastNonWsChar = ch;
      if (ch !== '.') lastWord = '';
    }
    i++;
  }

  return strings;
}

/**
 * Masks the `const publications = [ ... ];` clinical citations array in
 * src/components/Publications.astro so verbatim academic titles and journal
 * names are excluded from editorial rules.
 */
function maskPublicationsCitations(content) {
  return content.replace(/const\s+publications\s*=\s*\[[\s\S]*?\];/, (match) =>
    maskPreservingNewlines(match),
  );
}

/**
 * Splits an Astro file into frontmatter, template HTML, and <script> blocks
 * with exact 1-based starting line numbers.
 */
function parseAstroFile(content) {
  let frontmatter = '';
  let frontmatterStartLine = 1;
  let body = content;
  let bodyStartLine = 1;

  if (content.startsWith('---')) {
    const endMatch = content.slice(3).match(/\r?\n---(?:\r?\n|$)/);
    if (endMatch && endMatch.index !== undefined) {
      frontmatter = content.slice(3, 3 + endMatch.index);
      frontmatterStartLine = 1;
      const bodyOffset = 3 + endMatch.index + endMatch[0].length;
      body = content.slice(bodyOffset);
      bodyStartLine = content.slice(0, bodyOffset).split('\n').length;
    }
  }

  const scripts = [];
  let htmlOnly = body;

  // Extract <script> blocks and mask them in htmlOnly
  htmlOnly = htmlOnly.replace(
    /<script\b[^>]*>([\s\S]*?)<\/script>/gi,
    (fullMatch, scriptBody, offset) => {
      const openTagLen = fullMatch.indexOf('>') + 1;
      const scriptLine =
        bodyStartLine +
        body.slice(0, offset + openTagLen).split('\n').length -
        1;
      scripts.push({ content: scriptBody, startLine: scriptLine });
      return maskPreservingNewlines(fullMatch);
    },
  );

  // Mask <style> blocks, HTML comments, and JSX comments
  htmlOnly = htmlOnly
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, maskPreservingNewlines)
    .replace(/<!--[\s\S]*?-->/g, maskPreservingNewlines)
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, maskPreservingNewlines);

  return {
    frontmatter,
    frontmatterStartLine,
    htmlOnly,
    bodyStartLine,
    scripts,
  };
}

/**
 * Extracts static HTML text nodes from an Astro template (outside tags and
 * `{...}` expressions), returning `{ text, line }` entries.
 */
function extractHtmlTextNodes(html, startLine) {
  const nodes = [];
  let i = 0;
  let line = startLine;
  let buf = '';
  let bufLine = startLine;

  const flush = () => {
    const trimmed = buf.trim();
    if (trimmed) {
      nodes.push({ text: trimmed, line: bufLine });
    }
    buf = '';
  };

  while (i < html.length) {
    const ch = html[i];
    if (ch === '<') {
      flush();
      let inQuote = null;
      while (i < html.length) {
        const c = html[i];
        if (c === '\n') line++;
        if (inQuote) {
          if (c === inQuote) inQuote = null;
        } else if (c === '"' || c === "'") {
          inQuote = c;
        } else if (c === '>') {
          i++;
          break;
        }
        i++;
      }
      continue;
    }

    if (ch === '{') {
      flush();
      const exprStart = i;
      const exprStartLine = line;
      let depth = 1;
      i++;
      let inQuote = null;
      while (i < html.length && depth > 0) {
        const c = html[i];
        if (c === '\n') line++;
        if (inQuote) {
          if (c === '\\') {
            i += 2;
            continue;
          }
          if (c === inQuote) inQuote = null;
        } else if (c === '"' || c === "'" || c === '`') {
          inQuote = c;
        } else if (c === '{') {
          depth++;
        } else if (c === '}') {
          depth--;
        }
        i++;
      }
      // Also inspect leaf JSX elements inside expression blocks (e.g. `.map(...)`)
      const exprText = html.slice(exprStart, i);
      const leafRe = /<([a-z][a-z0-9-]*)\b[^>]*>([^<>{}]+)<\/\1>/gi;
      let leafMatch;
      while ((leafMatch = leafRe.exec(exprText)) !== null) {
        const inner = leafMatch[2].trim();
        if (!inner) continue;
        const leafLine =
          exprStartLine +
          exprText.slice(0, leafMatch.index).split('\n').length -
          1;
        nodes.push({ text: inner, line: leafLine });
      }
      continue;
    }

    if (!buf && !/\s/.test(ch)) {
      bufLine = line;
    }
    if (ch === '\n') line++;
    buf += ch;
    i++;
  }
  flush();
  return nodes;
}

/**
 * Extracts static text inside Astro `<h1..h6>` heading elements.
 */
function extractAstroHeadings(html, startLine) {
  const headings = [];
  const headingRe = /<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi;
  let match;
  while ((match = headingRe.exec(html)) !== null) {
    const rawInner = match[1];
    // Strip `{...}` expressions and inner HTML tags to inspect static copy only
    const staticText = rawInner
      .replace(/\{[\s\S]*?\}/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!staticText) continue;
    const line = startLine + html.slice(0, match.index).split('\n').length - 1;
    headings.push({ text: staticText, line });
  }
  return headings;
}

/**
 * Checks a heading or UI title for Title Case violations while allowing
 * proper nouns, brand names, geographic names, and technical acronyms.
 */
function findTitleCaseViolation(rawHeading) {
  // Remove inline code and URLs before checking casing
  let text = stripUrlsAndInlineCode(rawHeading).trim();
  if (!text) return null;

  // Mask allowed multi-word proper phrases with lowercase placeholders
  for (const phrase of ALLOWED_PROPER_PHRASES) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    text = text.replace(new RegExp(escaped, 'g'), 'proper');
  }

  // Split on `|` separators (e.g. "Page title | Jon Ramos")
  const segments = text.split('|');

  for (const segment of segments) {
    const tokens = segment.trim().split(/\s+/).filter(Boolean);

    let afterSentenceEnd = true;

    for (let idx = 0; idx < tokens.length; idx++) {
      const rawToken = tokens[idx];
      const endsSentence = /[.?!:]$/.test(rawToken);
      const word = rawToken.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}']+$/gu, '');

      if (!word) {
        if (endsSentence) afterSentenceEnd = true;
        continue;
      }

      if (idx === 0 || afterSentenceEnd) {
        afterSentenceEnd = endsSentence;
        continue;
      }

      // Allow all-caps acronyms (REPL, ICU, WCAG, PMC, PR, CI, COVID-19, etc.)
      if (/^[\p{Lu}\d-]+$/u.test(word) && /\p{Lu}/u.test(word)) {
        afterSentenceEnd = endsSentence;
        continue;
      }

      // Allow camelCase / technical identifiers with internal uppercase (e.g. PageSpeed, ClojureScript, i18n)
      if (/^[\p{Ll}]/u.test(word)) {
        afterSentenceEnd = endsSentence;
        continue;
      }

      // Allow explicit proper nouns / brands / places
      if (ALLOWED_PROPER_NOUNS.has(word)) {
        afterSentenceEnd = endsSentence;
        continue;
      }

      // Check hyphenated words (e.g. "Lasarte-Oria" or "Open-Source")
      if (word.includes('-')) {
        const parts = word.split('-').filter(Boolean);
        const allAllowed = parts.every(
          (p) =>
            ALLOWED_PROPER_NOUNS.has(p) ||
            /^[\p{Ll}\d]+$/u.test(p) ||
            /^[\p{Lu}\d]+$/u.test(p),
        );
        if (allAllowed) {
          afterSentenceEnd = endsSentence;
          continue;
        }
      }

      // Capitalized non-initial word that is not an acronym or proper noun
      if (/^\p{Lu}\p{Ll}/u.test(word)) {
        return word;
      }

      afterSentenceEnd = endsSentence;
    }
  }

  return null;
}

function checkTextForPunctuation(relPath, line, text, violations) {
  const cleaned = stripUrlsAndInlineCode(text);
  for (const rule of NON_STRAIGHT_PUNCTUATION) {
    if (cleaned.includes(rule.char)) {
      violations.push({
        file: relPath,
        line,
        rule: 'straight-punctuation',
        message: `Non-straight punctuation (${rule.name}, ${rule.code})`,
        snippet: text.trim().slice(0, 120),
      });
    }
  }
}

function checkTextForAiCliches(relPath, line, text, violations) {
  const cleaned = stripUrlsAndInlineCode(text);
  for (const rule of BANNED_AI_CLICHES) {
    rule.regex.lastIndex = 0;
    const match = rule.regex.exec(cleaned);
    if (match) {
      violations.push({
        file: relPath,
        line,
        rule: 'no-ai-cliche',
        message: `Banned AI cliché (${rule.lang}): "${match[0]}"`,
        snippet: text.trim().slice(0, 120),
      });
    }
  }
}

function checkHeadingForSentenceCase(relPath, line, text, violations) {
  const offendingWord = findTitleCaseViolation(text);
  if (offendingWord) {
    violations.push({
      file: relPath,
      line,
      rule: 'sentence-case-heading',
      message: `Title Case heading/title (unexpected capitalized word "${offendingWord}")`,
      snippet: text.trim().slice(0, 120),
    });
  }
}

function checkMarkdownFile(absPath, relPath, violations) {
  const content = fs.readFileSync(absPath, 'utf8');
  const lines = content.split('\n');
  let inFence = false;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (/^(?:```|~~~)/.test(trimmed)) {
      inFence = !inFence;
      continue;
    }
    if (inFence || !trimmed) continue;

    const lineNum = i + 1;
    const headingMatch = trimmed.match(/^#{1,6}\s+(.+)$/);
    if (headingMatch) {
      checkHeadingForSentenceCase(
        relPath,
        lineNum,
        headingMatch[1],
        violations,
      );
    }

    checkTextForPunctuation(relPath, lineNum, rawLine, violations);
    checkTextForAiCliches(relPath, lineNum, rawLine, violations);
  }
}

function checkCodeFile(absPath, relPath, violations) {
  let content = fs.readFileSync(absPath, 'utf8');
  const ext = path.extname(absPath);

  if (relPath === 'src/components/Publications.astro') {
    content = maskPublicationsCitations(content);
  }

  if (ext === '.astro') {
    const {
      frontmatter,
      frontmatterStartLine,
      htmlOnly,
      bodyStartLine,
      scripts,
    } = parseAstroFile(content);

    for (const str of extractJsStringLiterals(
      frontmatter,
      frontmatterStartLine,
    )) {
      if (isNonProseString(str.value)) continue;
      checkTextForPunctuation(relPath, str.line, str.value, violations);
      checkTextForAiCliches(relPath, str.line, str.value, violations);
    }

    for (const script of scripts) {
      for (const str of extractJsStringLiterals(
        script.content,
        script.startLine,
      )) {
        if (isNonProseString(str.value)) continue;
        checkTextForPunctuation(relPath, str.line, str.value, violations);
        checkTextForAiCliches(relPath, str.line, str.value, violations);
      }
    }

    for (const node of extractHtmlTextNodes(htmlOnly, bodyStartLine)) {
      checkTextForPunctuation(relPath, node.line, node.text, violations);
      checkTextForAiCliches(relPath, node.line, node.text, violations);
    }

    for (const heading of extractAstroHeadings(htmlOnly, bodyStartLine)) {
      checkHeadingForSentenceCase(
        relPath,
        heading.line,
        heading.text,
        violations,
      );
    }
    return;
  }

  const isJsx = ext === '.tsx';
  const checkTitleKeys = TITLE_KEY_FILES.has(relPath);

  for (const str of extractJsStringLiterals(content, 1, { isJsx })) {
    if (isNonProseString(str.value)) continue;
    checkTextForPunctuation(relPath, str.line, str.value, violations);
    checkTextForAiCliches(relPath, str.line, str.value, violations);
    if (checkTitleKeys && isTitleKey(str.key)) {
      checkHeadingForSentenceCase(relPath, str.line, str.value, violations);
    }
  }
}

function main() {
  const files = collectTargetFiles();
  const violations = [];

  for (const absPath of files) {
    const relPath = toRepoRelative(absPath);
    if (relPath.endsWith('.md')) {
      checkMarkdownFile(absPath, relPath, violations);
    } else {
      checkCodeFile(absPath, relPath, violations);
    }
  }

  if (violations.length > 0) {
    const affectedFiles = new Set(violations.map((v) => v.file));
    for (const v of violations) {
      console.error(
        `${v.file}:${v.line}: [${v.rule}] ${v.message} -> "${v.snippet}"`,
      );
    }
    console.error(
      `\nFound ${violations.length} editorial violation(s) across ${affectedFiles.size} file(s).`,
    );
    process.exit(1);
  }

  console.log(
    `copy:check passed (${files.length} files checked, 0 violations).`,
  );
}

main();
