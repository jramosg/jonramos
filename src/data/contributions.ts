/**
 * Open Source Contributions
 * Grouped by project for professional presentation
 */

export type ContributionTier = 'featured' | 'notable' | 'minor';

export interface Contribution {
  title: string;
  description: string;
  impact?: string;
  prLink?: string;
  date: string;
  tags?: string[];
  tier?: ContributionTier; // featured = major new features, notable = enhancements/important fixes, minor = small fixes/refactors
}

export interface Project {
  name: string;
  description: string;
  repository: string;
  website?: string;
  logo?: string;
  technology: string[];
  contributions: Contribution[];
  stats?: {
    stars?: number;
    category?: string;
  };
}

export const projects: Project[] = [
  {
    name: 'clj-kondo',
    description:
      'A static analyzer and linter for Clojure code that sparks joy',
    repository: 'https://github.com/clj-kondo/clj-kondo',
    website: 'https://github.com/clj-kondo/clj-kondo',
    logo: '/src/assets/clj-kondo.svg',
    technology: ['Clojure', 'Static Analysis', 'Linting'],
    stats: {
      category: 'Developer Tools',
    },
    contributions: [
      {
        title: 'New linter: :if-x-x-y',
        description:
          'Added the `:if-x-x-y` linter to suggest replacing `(if x x y)` with `(or x y)` when the condition is a simple symbol. Disabled by default, with documentation, configuration entry, and tests for the pattern and false-positive guards. Resolves #2062.',
        impact:
          'Flags defensive `(if x x default)` expressions that can be written as `(or x default)`',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2831',
        date: '2026-05-21',
        tags: ['linter', 'new-feature', 'idiomatic-clojure'],
        tier: 'featured',
      },
      {
        title: 'Remove redundant ignore for discouraged var',
        description:
          'Removed an unused `#_:clj-kondo/ignore` directive on the regex memoization helper after the discouraged-var warning it suppressed no longer applied.',
        impact:
          'Removes a dead lint suppression so future discouraged-var regressions in that helper are still reported',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2820',
        date: '2026-05-21',
        tags: ['cleanup', 'lint-suppression'],
        tier: 'minor',
      },
      {
        title: 'Document missing :off linters in optional linters section',
        description:
          'Audited the optional-linters documentation and added off-by-default linters that were missing from the configuration reference.',
        impact:
          'Lists all opt-in linters in the configuration reference so users do not have to search changelogs',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2832',
        date: '2026-05-06',
        tags: ['documentation', 'linter', 'configuration'],
        tier: 'minor',
      },
      {
        title:
          'Fix :unused-excluded-var false positive with :refer and :rename',
        description:
          'Fixed a false positive where `:refer-clojure :exclude` combined with `:refer` `:rename` flagged the excluded var as unused. Because the referred-vars map keys by the renamed symbol while `:name` keeps the original, the excluded symbol never appeared in the used-vars set. Resolves #2813.',
        impact:
          'Stops false warnings when shadowing a core var via :exclude and reintroducing it under another name via :refer and :rename',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2816',
        date: '2026-04-18',
        tags: ['bugfix', 'linter', 'refer-rename', 'false-positive'],
        tier: 'notable',
      },
      {
        title: 'Fix definterface methods with multiple arities',
        description:
          'Refactored `analyze-defn` to extract a `method-arities-by-name` helper that accumulates all arities per method name and folds the definterface +1 target-object offset inline with `cond->>`. Previously, `(into {} meths)` dropped earlier entries when a `definterface` declared the same method name with different arities, leaving only the last arity for checks. Resolves #2814.',
        impact:
          'Preserves all arities on multi-arity definterface methods so protocol-method-arity checks report accurate warnings',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2815',
        date: '2026-04-18',
        tags: ['bugfix', 'definterface', 'arity-checking', 'protocols'],
        tier: 'notable',
      },
      {
        title: 'New linter: :unimplemented-protocol-method-arity',
        description:
          'Added the `:unimplemented-protocol-method-arity` linter to warn when a protocol or `definterface` method is implemented with an arity that does not match any declared arity.',
        impact:
          'Catches mismatched protocol and interface method arities at lint time instead of at the call site',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2804',
        date: '2026-04-14',
        tags: ['linter', 'new-feature', 'protocols', 'arity-checking'],
        tier: 'featured',
      },
      {
        title: 'New linter: :not-nil?',
        description:
          'Added the `:not-nil?` linter to suggest `(some? x)` instead of `(not (nil? x))`. Includes ClojureScript support, configurable level, ignore handling, tests, and documentation.',
        impact:
          'Flags `(not (nil? x))` checks across Clojure and ClojureScript codebases so teams can replace them with `(some? x)`',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2789',
        date: '2026-04-14',
        tags: ['linter', 'new-feature', 'idiomatic-clojure'],
        tier: 'featured',
      },
      {
        title: 'Cache path separator regex pattern',
        description:
          'Replaced repeated `re-pattern` calls in `files-count` and `process-file` with a precomputed `path-separator-pat` regex constant, avoiding pattern compilation on every classpath entry.',
        impact:
          'Cuts per-entry regex compilation overhead during classpath analysis on projects with large dependency trees',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2791',
        date: '2026-03-17',
        tags: ['performance', 'classpath'],
        tier: 'minor',
      },
      {
        title: 'Fix linter-specific ignore for excluded vars',
        description:
          'Fixed linter-specific ignore metadata (such as `#_{:clj-kondo/ignore [:invalid-arity]}`) to suppress only the specified linters instead of all linters. Updated `utils/ignored?` to accept an optional linter parameter, passed linter types from `linters.clj` and `analyzer/namespace.clj`, and extended support to inline metadata.',
        impact:
          'Lets developers suppress specific linter warnings on excluded vars without silencing unrelated linters',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2771',
        date: '2026-03-03',
        tags: ['bugfix', 'linter', 'ignore-metadata'],
        tier: 'notable',
      },
      {
        title: 'Add type support for pmap with arity checking',
        description:
          'Added type definitions and arity checking for `pmap`, requiring 2 or more arguments. Refactored `map` and `mapcat` to share the same type definition.',
        impact:
          'Catches invalid `pmap` arities and argument types at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2766',
        date: '2026-02-01',
        tags: ['type-system', 'concurrency', 'arity-checking'],
        tier: 'notable',
      },
      {
        title: 'New linter: :redundant-declare',
        description:
          'Added the `:redundant-declare` linter to warn when `declare` is used after a var is already defined in the same namespace, with configuration, documentation, and tests.',
        impact:
          'Flags redundant `declare` forms after a var is already defined in the namespace',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2769',
        date: '2026-02-09',
        tags: ['linter', 'new-feature', 'declarations'],
        tier: 'featured',
      },
      {
        title: 'Add type support for future-related functions',
        description:
          'Added type definitions and tests for `future`, `future-call`, `future-done?`, `future-cancel`, and `future-cancelled?`.',
        impact:
          'Catches type mismatches on future creation, status checks, and cancellation calls at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2765',
        date: '2025-02-01',
        tags: ['type-system', 'concurrency', 'futures', 'testing'],
        tier: 'notable',
      },
      {
        title: 'Refactor lint-cond-constants! to eliminate sexpr usage',
        description:
          'Refactored `lint-cond-constants!` to remove expensive `sexpr` calls during conditional linting.',
        impact:
          'Cuts `sexpr` conversion overhead when linting conditional expressions',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2759',
        date: '2026-01-25',
        tags: ['performance', 'refactor', 'linting'],
        tier: 'notable',
      },
      {
        title: 'Fix false positive for throw with string in CLJS',
        description:
          'Fixed a false positive where throwing a string in ClojureScript triggered a type mismatch warning.',
        impact:
          'Stops false type mismatch warnings on `throw` expressions with string values in CLJS',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2763',
        date: '2026-01-25',
        tags: ['bugfix', 'cljs', 'type-checking'],
        tier: 'minor',
      },
      {
        title: 'New linter: :aliased-referred-var',
        description:
          'Added the `:aliased-referred-var` linter to warn when a var is both referred and accessed via an alias in the same namespace.',
        impact:
          'Flags mixed referred and aliased access to the same var within a namespace',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2736',
        date: '2026-01-19',
        tags: ['linter', 'new-feature', 'namespaces'],
        tier: 'featured',
      },
      {
        title: 'New linter: :is-message-not-string',
        description:
          'Added the `:is-message-not-string` linter to warn when `clojure.test/is` receives a non-string message argument.',
        impact:
          'Catches non-string assertion messages in `clojure.test/is` calls at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2752',
        date: '2026-01-19',
        tags: ['linter', 'new-feature', 'testing'],
        tier: 'featured',
      },
      {
        title: 'Fix def + defmethod :def-fn warning location',
        description:
          'Fixed `:def-fn` warnings on `def` + `defmethod` combinations so they report valid source locations.',
        impact:
          'Reports accurate source locations for `:def-fn` warnings on `def` + `defmethod` forms',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2757',
        date: '2026-01-19',
        tags: ['bugfix', 'linter', 'location'],
        tier: 'minor',
      },
      {
        title: 'Add location metadata to :unused-excluded-var linter',
        description:
          'Added location metadata to excluded vars in `ns-unmap` for the `:unused-excluded-var` linter.',
        impact:
          'Reports exact source locations for unused exclusions in `ns-unmap`',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2754',
        date: '2026-01-19',
        tags: ['enhancement', 'linter', 'metadata'],
        tier: 'minor',
      },
      {
        title: 'Fix gensym bindings in nested syntax quotes',
        description:
          'Fixed recognition of gensym bindings inside nested syntax quotes during analysis.',
        impact:
          'Prevents false warnings on gensym bindings in nested syntax-quoted macros',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2751',
        date: '2026-01-19',
        tags: ['bugfix', 'macros', 'analysis'],
        tier: 'minor',
      },
      {
        title: 'Fix primitive array class syntax recognition',
        description:
          'Fixed a regression where primitive array class syntax (such as `byte/1` and `int/2`) was not recognized during type checking.',
        impact:
          'Restores type checking for Clojure 1.12 primitive array class syntax',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2748',
        date: '2026-01-19',
        tags: ['bugfix', 'type-checking', 'clojure-1.12'],
        tier: 'notable',
      },
      {
        title: 'Extend :equals-expected-position linter to not=',
        description:
          'Extended the `:equals-expected-position` linter to also warn on `not=` when the expected value is not the first argument.',
        impact:
          'Applies the same expected-value-first check to `not=` assertions as `=`',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2740',
        date: '2026-01-19',
        tags: ['enhancement', 'linter', 'equality'],
        tier: 'minor',
      },
      {
        title: 'Fix false positive for throw in CLJS with non-throwable values',
        description:
          'Fixed false positive warnings on `throw` in ClojureScript when throwing non-throwable values.',
        impact:
          'Stops false warnings on valid `throw` expressions with non-throwable values in CLJS',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2750',
        date: '2026-01-19',
        tags: ['bugfix', 'cljs', 'throw'],
        tier: 'minor',
      },
      {
        title: 'Extend :unreachable-code linter for reader conditionals',
        description:
          'Updated the `:unreachable-code` linter to warn when `:default` is not the last branch in a reader conditional.',
        impact:
          'Catches unreachable branches placed after `:default` in reader conditionals',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2738',
        date: '2026-01-19',
        tags: ['enhancement', 'linter', 'reader-conditionals'],
        tier: 'notable',
      },
      {
        title: 'Add :duplicate-refer linter and tests',
        description:
          'Added the `:duplicate-refer` linter to warn on duplicate entries in `:refer` vectors inside `:require` forms, with documentation and tests.',
        impact:
          'Catches duplicate symbols in `:require` `:refer` vectors at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2737',
        date: '2026-01-14',
        tags: ['linter', 'new-feature', 'code-quality'],
        tier: 'featured',
      },
      {
        title: 'New linter: :unused-excluded-var',
        description:
          'Added the `:unused-excluded-var` linter to warn on vars listed in `:refer-clojure :exclude` that are never shadowed or redefined in the namespace.',
        impact: 'Flags stale entries in `:refer-clojure :exclude` vectors',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2679',
        date: '2025-12-31',
        tags: ['linter', 'code-quality', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'New linter: :destructured-or-always-evaluates',
        description:
          'Added the `:destructured-or-always-evaluates` linter to warn on s-expressions in `:or` map destructuring defaults, which Clojure evaluates eagerly even when the key is present.',
        impact:
          'Catches eager evaluation bugs in `:or` destructuring defaults before they run at runtime',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2702',
        date: '2025-12-31',
        tags: ['linter', 'bug-prevention', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'New linter: :unquote-not-syntax-quoted',
        description:
          'Added the `:unquote-not-syntax-quoted` linter to warn when `~` or `~@` appears outside a syntax-quote (`) form.',
        impact:
          'Catches misplaced unquote and unquote-splicing forms in macro code at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2681',
        date: '2025-12-18',
        tags: ['linter', 'macros', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'New linter: :unresolved-excluded-var',
        description:
          'Added the `:unresolved-excluded-var` linter to warn when `:refer-clojure :exclude` references a symbol that does not exist in `clojure.core`.',
        impact: 'Catches typos in `:refer-clojure :exclude` at analysis time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2675',
        date: '2025-12-22',
        tags: ['linter', 'validation', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Add array type system support',
        description:
          'Added an array type to the type checker along with type signatures for `to-array`, `alength`, `aget`, `aset`, and `aclone`.',
        impact:
          'Catches type mismatches on Java array interop calls at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2697',
        date: '2025-12-29',
        tags: ['type-system', 'java-interop', 'static-analysis'],
        tier: 'featured',
      },
      {
        title: 'Add type checking for sorted collections',
        description:
          'Added type checking definitions for `sorted-map-by`, `sorted-set`, and `sorted-set-by`.',
        impact:
          'Catches argument and return type mismatches on sorted collection constructors',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2694',
        date: '2025-12-27',
        tags: ['type-system', 'collections'],
        tier: 'notable',
      },
      {
        title: 'Fix :unexpected-recur false positive in core.match',
        description:
          'Fixed a false positive `:unexpected-recur` warning when `recur` is used inside `clojure.core.match/match` expressions.',
        impact:
          'Stops false `:unexpected-recur` warnings on valid `recur` loops inside `match` blocks',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2672',
        date: '2025-12-16',
        tags: ['bugfix', 'control-flow'],
        tier: 'minor',
      },
      {
        title: 'Report unresolved namespaces in namespaced maps',
        description:
          'Added analysis to report unresolved namespace warnings for namespaced maps that use an unknown alias.',
        impact:
          'Catches missing or misspelled aliases in namespaced map literals at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2686',
        date: '2025-12-20',
        tags: ['analysis', 'namespaces'],
        tier: 'notable',
      },
      {
        title: 'Add :ratio type support for numerator and denominator',
        description:
          'Added `:ratio` to the clj-kondo type system along with type checking for `numerator` and `denominator`.',
        impact:
          'Catches non-ratio arguments passed to `numerator` and `denominator` at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2684',
        date: '2025-12-20',
        tags: ['type-system', 'ratio', 'static-analysis', 'core-functions'],
        tier: 'notable',
      },
      {
        title: 'Add type support for repeatedly',
        description: 'Added type definitions for `repeatedly`.',
        impact:
          'Catches invalid argument types passed to `repeatedly` at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2674',
        date: '2025-12-16',
        tags: ['type-system', 'core-functions'],
        tier: 'minor',
      },
      {
        title: 'Fix :refer-clojure :exclude handling for ignored vars',
        description:
          'Updated `:refer-clojure :exclude` handling to respect `#_clj-kondo/ignore` metadata on excluded symbols.',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2717',
        date: '2026-01-08',
        tier: 'minor',
      },
      {
        title: 'New linter: condition always true for clojure.test/is',
        description:
          'Added a linter to warn when literals or constants that always evaluate to truthy are passed to `clojure.test/is`.',
        impact:
          'Catches always-true `clojure.test/is` assertions that can never fail',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2722',
        date: '2026-01-08',
        tags: ['linter', 'testing', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Add type checking for clojure.test functions',
        description:
          'Added type checking definitions for `clojure.test` functions including `is`, `testing`, and `deftest`.',
        impact: 'Catches type mismatches in `clojure.test` calls at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2706',
        date: '2026-01-08',
        tags: ['type-system', 'testing', 'static-analysis'],
        tier: 'notable',
      },
      {
        title: 'New linter: redundant format',
        description:
          'Added a linter to warn when `format` is called with a format string that contains no format specifiers.',
        impact:
          'Flags unnecessary `format` calls that have no format specifiers',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2716',
        date: '2026-01-08',
        tags: ['linter', 'formatting', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Fix regression for unused binding warnings',
        description:
          "Fixed a regression that produced false positive unused binding warnings in `~'~` unquote expressions.",
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2715',
        date: '2026-01-07',
        tier: 'minor',
      },
      {
        title: 'Fix unused value linter for defmethod bodies',
        description:
          'Updated the unused value linter to allow unused values in `defmethod` bodies.',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2714',
        date: '2026-01-06',
        tier: 'minor',
      },
      {
        title: 'Add class type and type checking support',
        description:
          'Added the `class` type and type checking for `instance?`, `cast`, `class`, `make-array`, `bases`, and `supers`.',
        impact:
          'Catches invalid class arguments passed to reflection and array functions at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2725',
        date: '2026-01-10',
        tags: ['type-system', 'class', 'static-analysis'],
        tier: 'featured',
      },
      {
        title: 'Add inst type and support for inst-ms',
        description:
          'Added the `inst` type and type checking for `inst-ms` and `inst-ms*`.',
        impact:
          'Catches non-instant arguments passed to `inst-ms` and `inst-ms*` at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2733',
        date: '2026-01-14',
        tags: ['type-system', 'inst', 'static-analysis', 'bugfix'],
        tier: 'notable',
      },
      {
        title: 'Rename linter for unresolved excluded vars',
        description:
          'Renamed `:refer-clojure-exclude-unresolved-var` to `:unresolved-excluded-var` and updated all references in documentation, configuration, and tests.',
        impact:
          'Aligns the linter key name with `:unused-excluded-var` across config and docs',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2705',
        date: '2025-12-31',
        tags: ['refactoring', 'linter', 'naming'],
        tier: 'minor',
      },
    ],
  },
  {
    name: 'cljfmt',
    description:
      'A tool for formatting Clojure code according to consistent style guidelines',
    repository: 'https://github.com/weavejester/cljfmt',
    website: 'https://github.com/weavejester/cljfmt',
    technology: ['Clojure', 'Code Formatting', 'Developer Tools'],
    stats: {
      category: 'Developer Tools',
    },
    contributions: [
      {
        title: 'Fix split-keypairs inserting newline before first map key',
        description:
          'Fixed `:split-keypairs-over-multiple-lines?` so it no longer inserts a stray newline before the first key in a map. `map-key-without-line-break?` now requires a left sibling, excluding the first map position from line-break insertion.',
        impact:
          'Removes the stray blank line before the first key when splitting map key-pairs',
        prLink: 'https://github.com/weavejester/cljfmt/pull/409',
        date: '2026-04-01',
        tags: ['bugfix', 'formatting', 'split-keypairs'],
        tier: 'notable',
      },
      {
        title: 'Validate symbol key syntax in configuration maps',
        description:
          'Added validation for symbol-keyed configuration maps such as `:aligned-forms` and `:extra-blank-line-forms` so malformed keys raise an explicit error instead of silently producing wrong output. Resolves issue #405.',
        impact:
          'Catches typos and quoting mistakes in cljfmt configuration up front instead of silently disabling formatting rules',
        prLink: 'https://github.com/weavejester/cljfmt/pull/406',
        date: '2026-04-01',
        tags: ['validation', 'configuration', 'error-handling'],
        tier: 'notable',
      },
      {
        title: 'Fix README examples for symbol-keyed configuration options',
        description:
          "Corrected README examples for `:aligned-forms` and `:extra-blank-line-forms` to use bare symbols (`{let #{0}}`, `{cond :all}`) instead of quoted symbols (`{'let #{0}}`), matching the format the configuration loader accepts.",
        impact:
          'Stops users from copying documentation examples that fail to parse',
        prLink: 'https://github.com/weavejester/cljfmt/pull/407',
        date: '2026-03-27',
        tags: ['documentation', 'configuration'],
        tier: 'minor',
      },
      {
        title: 'Cache find-namespace result across formatting passes',
        description:
          'Cached the namespace name under `::ns-name` in opts so `indent`, `align-form-columns`, and other passes reuse it instead of re-running `find-namespace` on the same form. Both `indent` and `align-form-columns` check the cached value before falling back to discovery.',
        impact:
          'Removes repeated namespace lookups when multiple formatting passes inspect the same form',
        prLink: 'https://github.com/weavejester/cljfmt/pull/402',
        date: '2026-03-18',
        tags: ['performance', 'optimization', 'namespaces'],
        tier: 'notable',
      },
      {
        title: 'Add :max-column-alignment-gap option',
        description:
          'Added the `:max-column-alignment-gap` option to cap the number of spaces inserted between a key and its aligned value, preventing wide padding in maps with outlier keys while keeping normal alignment on shorter keys.',
        impact:
          'Caps horizontal alignment padding in maps that contain unusually long keys',
        prLink: 'https://github.com/weavejester/cljfmt/pull/399',
        date: '2026-02-28',
        tags: ['formatting', 'alignment', 'new-feature', 'configuration'],
        tier: 'featured',
      },
      {
        title: 'Compile indent rules once per file',
        description:
          'Changed indent rule processing to compile indent rules once per file instead of once per AST node during formatting.',
        impact:
          'Cuts formatting time on large files by removing per-node rule compilation',
        prLink: 'https://github.com/weavejester/cljfmt/pull/401',
        date: '2026-03-11',
        tags: ['performance', 'indentation', 'optimization'],
        tier: 'notable',
      },
      {
        title: 'Add support for :refer indentation rules',
        description:
          'Added indentation rule lookup for vars brought in via `:refer` in namespace declarations. cljfmt now resolves the source namespace for referred vars and applies any indentation rules configured for the fully-qualified symbol.',
        impact:
          'Applies configured indentation rules to referred vars without requiring duplicate per-namespace entries',
        prLink: 'https://github.com/weavejester/cljfmt/pull/393',
        date: '2026-01-22',
        tags: ['formatting', 'indentation', 'namespaces', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Add :blank-lines-separate-alignment? option',
        description:
          'Added the `:blank-lines-separate-alignment?` configuration option so column alignment treats blank lines as group boundaries. Refactored column alignment to support both whole-form alignment and per-group alignment.',
        impact:
          'Lets blank lines split bindings or map entries into independently aligned groups',
        prLink: 'https://github.com/weavejester/cljfmt/pull/381',
        date: '2026-02-12',
        tags: ['formatting', 'alignment', 'new-feature', 'configuration'],
        tier: 'featured',
      },
      {
        title: 'Fix case-sensitive sorting in sort-ns-references',
        description:
          'Changed `:sort-ns-references?` to sort case-insensitively so uppercase namespace references no longer sort ahead of lowercase ones. Updated `node-sort-string` and added a regression test.',
        impact: 'Sorts namespace references alphabetically regardless of case',
        prLink: 'https://github.com/weavejester/cljfmt/pull/389',
        date: '2026-01-20',
        tags: ['bugfix', 'sorting', 'case-insensitive'],
        tier: 'notable',
      },
      {
        title: 'Add :align-single-column-lines? configuration option',
        description:
          'Added the `:align-single-column-lines?` option to control column alignment in maps and forms when entries contain multi-line values.',
        impact:
          'Prevents excessive horizontal padding in maps and forms with multi-line values',
        prLink: 'https://github.com/weavejester/cljfmt/pull/383',
        date: '2025-12-23',
        tags: ['formatting', 'configuration', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Ignore .clj config files by default',
        description:
          'Disabled loading `.clj` configuration files by default and added the `:read-clj-config-files?` opt-in flag. When a `.clj` config file is present without the flag, cljfmt emits a warning and falls back to `.edn` configuration if available.',
        impact:
          'Prevents executing arbitrary Clojure code from untrusted config files while keeping an explicit opt-in and `.edn` fallback',
        date: '2026-01-28',
        tags: ['security', 'configuration', 'compatibility'],
        prLink: 'https://github.com/weavejester/cljfmt/pull/392',
        tier: 'featured',
      },
      {
        title: 'Add :normalize-newlines-at-file-end? option',
        description:
          'Added the `:normalize-newlines-at-file-end?` option to strip extra trailing blank lines and terminate formatted files with a single newline character.',
        impact:
          'Standardizes EOF newlines across formatted files and avoids spurious trailing-whitespace diffs',
        date: '2026-01-28',
        tags: ['formatting', 'newline', 'option'],
        prLink: 'https://github.com/weavejester/cljfmt/pull/394',
        tier: 'featured',
      },
    ],
  },
  {
    name: 'Calva',
    description: 'Clojure & ClojureScript Interactive Programming for VS Code',
    repository: 'https://github.com/BetterThanTomorrow/calva',
    website: 'https://calva.io',
    logo: '/src/assets/calva.png',
    technology: ['TypeScript', 'VS Code Extension', 'Developer Tools'],
    stats: {
      category: 'Developer Tools',
    },
    contributions: [
      {
        title: 'Fix extract-function command argument handling',
        description:
          'Fixed the `extract-function` command to always append selection-end coordinates because `clojure-lsp` destructures those arguments unconditionally. Without them, a 4-argument call threw `IndexOutOfBoundsException` when no region was selected.',
        impact:
          'Restores LSP-backed extract-function refactoring when invoked without an active selection',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3174',
        date: '2026-04-23',
        tags: ['bugfix', 'lsp', 'refactoring', 'extract-function'],
        tier: 'notable',
      },
      {
        title: 'Fix status bar stuck on "Launching REPL" after failed jack-in',
        description:
          'Updated the status bar to listen for jack-in task failure and interruption events so a failed or cancelled jack-in no longer leaves the status bar stuck on "Launching REPL".',
        impact:
          'Clears the stale "Launching REPL" indicator when a jack-in fails or is cancelled',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3177',
        date: '2026-04-18',
        tags: ['bugfix', 'jack-in', 'status-bar', 'repl'],
        tier: 'notable',
      },
      {
        title:
          'Bump cljfmt to 0.16.4 and fix "Format and Align Current Form" on maps',
        description:
          'Updated `dev.weavejester/cljfmt` to 0.16.4 and fixed Calva\'s "Format and Align Current Form" command so top-level map literals align as expected.',
        impact:
          'Pulls in upstream cljfmt fixes and restores map alignment in Format and Align Current Form',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3170',
        date: '2026-04-16',
        tags: ['bugfix', 'formatting', 'cljfmt', 'alignment'],
        tier: 'notable',
      },
      {
        title: 'Fix test name search pattern across nREPL bencode transport',
        description:
          'Changed `testNameSearchPattern` from backslash-escaped regex characters to character-class syntax (`[?]` instead of `\\?`). Backslashes could be dropped or misread across nREPL bencode transport, breaking discovery for test names containing `?` or `*`.',
        impact:
          'Restores "Run Test Under Cursor" for Clojure test names containing predicate punctuation like `?` or `*`',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3152',
        date: '2026-03-28',
        tags: ['bugfix', 'testing', 'nrepl', 'regex'],
        tier: 'minor',
      },
      {
        title: 'Strip leading #_ when evaluating selection',
        description:
          'Updated evaluate-selection so that when the cursor sits at the end of `#_(form)`, Calva strips the leading `#_` and sends `(form)` to the REPL instead of sending a discarded form.',
        impact:
          'Evaluates the inner form instead of silently returning nothing when evaluating a `#_`-prefixed expression',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3143',
        date: '2026-03-17',
        tags: ['bugfix', 'evaluation', 'discard-comments'],
        tier: 'notable',
      },
      {
        title: 'Fix performance regression in rainbow bracket highlighting',
        description:
          'Hoisted `vscode.workspace.getConfiguration` for comment-form settings out of the per-token highlight loop so it runs once per visible range pass instead of on every token. Resolves a multi-second hang on backward navigation and backspace in large files introduced in 2.0.564.',
        impact:
          'Removes multi-second freezes during backward navigation and backspace in large files',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3127',
        date: '2026-03-14',
        tags: ['bugfix', 'performance', 'highlighting', 'regression'],
        tier: 'notable',
      },
      {
        title: 'Allow custom comment forms',
        description:
          'Added configuration support for custom comment form names so users can register project-specific comment macros for structural editing. Resolves issue #3117.',
        impact:
          'Lets projects treat custom comment macros the same as standard `(comment ...)` forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3118',
        date: '2026-03-13',
        tags: [
          'enhancement',
          'comments',
          'configuration',
          'structural-editing',
        ],
        tier: 'notable',
      },
      {
        title: 'Detect #_ commented forms at all cursor positions',
        description:
          'Updated current-form detection to identify `#_` discard-commented forms regardless of where the cursor sits inside them. Previously, cursor position determined whether the `#_` prefix was included in the current form.',
        impact:
          'Makes evaluate-current-form and structural commands include `#_`-commented forms from any cursor position',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3114',
        date: '2026-03-03',
        tags: [
          'bugfix',
          'current-form',
          'discard-comments',
          'structural-editing',
        ],
        tier: 'notable',
      },
      {
        title: 'Include #_ commented forms in current form detection',
        description:
          'Updated current-form detection to include `#_` discard-commented forms so commands like evaluate-current-form span the full form including its leading `#_` marker.',
        impact:
          'Includes leading `#_` markers in current-form bounds for evaluation and structural commands',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3111',
        date: '2026-03-01',
        tags: ['bugfix', 'current-form', 'discard-comments'],
        tier: 'minor',
      },
      {
        title: 'Format affected forms after structural comment toggle',
        description:
          "Updated structural toggle-comment to run Calva's built-in formatter after inserting or removing comment markers so indentation stays aligned across the affected form.",
        impact: 'Prevents indentation drift when toggling structural comments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3110',
        date: '2026-02-28',
        tags: ['bugfix', 'comments', 'formatting', 'structural-editing'],
        tier: 'notable',
      },
      {
        title: 'Fix code navigation after starting REPL',
        description:
          'Fixed Ctrl+click go-to-definition failing after starting a REPL session by correcting the initialization order and state used to resolve navigation targets.',
        impact:
          'Keeps Ctrl+click go-to-definition working after starting a REPL session',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3104',
        date: '2026-02-25',
        tags: ['bugfix', 'code-navigation', 'repl'],
        tier: 'notable',
      },
      {
        title: 'Add customizable toggle comment shortcuts',
        description:
          'Updated `toggleLineCommentCommand` to accept arguments so users can bind separate keyboard shortcuts for line comments versus structural ignore commands, with tests and documentation. Resolves issue #3100.',
        impact:
          'Lets users bind dedicated shortcuts to line-comment and structural-ignore modes',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3101',
        date: '2026-02-23',
        tags: ['enhancement', 'comments', 'paredit', 'keybindings'],
        tier: 'notable',
      },
      {
        title: 'Fix toggle comment inside nested brackets',
        description:
          'Fixed toggle-comment when the cursor sits inside nested brackets or forms so it comments the inner form instead of the enclosing expression.',
        impact:
          'Targets the innermost form at the cursor when toggling comments in nested expressions',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3102',
        date: '2026-02-23',
        tags: ['bugfix', 'comments', 'structural-editing'],
        tier: 'minor',
      },
      {
        title: 'Fix uncomment when comment is not in first column',
        description:
          'Fixed uncomment to handle `;;` markers that start after column 0 while preserving leading indentation.',
        impact:
          'Preserves leading indentation when uncommenting indented lines',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3085',
        date: '2026-02-19',
        tags: ['bugfix', 'comments', 'indentation'],
        tier: 'minor',
      },
      {
        title: 'Fix toggle comment on unformatted partial selection',
        description:
          'Fixed toggle-comment when the selection is a partial, unformatted fragment rather than a complete Clojure form, preventing corrupted indentation.',
        impact:
          'Handles partial and unformatted selections without corrupting surrounding indentation',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3084',
        date: '2026-02-19',
        tags: ['bugfix', 'comments', 'selection'],
        tier: 'minor',
      },
      {
        title: 'Fix indentation glitch when toggling comments off',
        description:
          'Fixed an indentation shift that misaligned code after toggling `;;` line comments off.',
        impact: 'Keeps code alignment intact after removing `;;` line comments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3082',
        date: '2026-02-19',
        tags: ['bugfix', 'comments', 'indentation'],
        tier: 'minor',
      },
      {
        title: 'Fix insert semicolon at start of file',
        description:
          'Fixed insert-semicolon when a multi-line form starts at offset 0 of the file, where it previously misplaced the semicolon or threw an error.',
        impact:
          'Allows inserting semicolons cleanly on forms that begin at position 0',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3075',
        date: '2026-02-19',
        tags: ['bugfix', 'editor', 'semicolon'],
        tier: 'minor',
      },
      {
        title: 'Fix multi-line toggle comment structure and indentation',
        description:
          'Fixed multi-line toggle-comment to avoid breaking form structure during insertion and handled comments aligned with the same column as following code.',
        impact:
          'Prevents broken delimiters and misaligned indentation when toggling comments on multi-line forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3070',
        date: '2026-02-18',
        tags: ['bugfix', 'comments', 'indentation', 'structural-editing'],
        tier: 'notable',
      },
      {
        title: 'Fix multi-line toggle comment',
        description:
          'Fixed toggle-comment on multi-line selections to add and remove line comment markers on every selected line instead of affecting only the first or last line.',
        impact: 'Comments and uncomments every line in a multi-line selection',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3068',
        date: '2026-02-18',
        tags: ['bugfix', 'comments', 'selection'],
        tier: 'notable',
      },
      {
        title: 'Fix evaluate selection in comment context menu',
        description:
          'Fixed the "Evaluate selection" context-menu item when the selection lies inside or overlaps a comment form.',
        impact:
          'Restores context-menu selection evaluation inside comment blocks',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3064',
        date: '2026-02-17',
        tags: ['bugfix', 'evaluation', 'comments', 'context-menu'],
        tier: 'minor',
      },
      {
        title: 'Fix insert semicolon breaking code structure',
        description:
          'Fixed insert-semicolon so inserting a semicolon inside a form no longer splits surrounding Clojure structure.',
        impact:
          'Keeps delimiters balanced when inserting semicolons inside forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3062',
        date: '2026-02-17',
        tags: ['bugfix', 'editor', 'semicolon', 'structural-editing'],
        tier: 'minor',
      },
      {
        title: 'Add configurable toggle comment behavior',
        description:
          'Added the `calva.paredit.toggleCommentBehavior` setting and `toggleIgnoreForm` helper. Line comments still toggle when text is selected or the cursor is in a line comment; without a selection, users can pick between toggling `#_` on the current form, toggling `#_` on the parent form, or toggling `;;` on the current line. Updated documentation for all options.',
        impact:
          'Lets developers configure `#_` structural ignore or `;;` line comments as their default toggle action',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3093',
        date: '2026-02-20',
        tags: [
          'enhancement',
          'paredit',
          'comments',
          'configuration',
          'structural-editing',
        ],
        tier: 'featured',
      },
      {
        title: 'Fix undo after insert semicolon',
        description:
          'Changed `insertSemiColon` to apply all edits inside a single document model transaction instead of multiple separate edits so one undo reverts the entire operation.',
        impact: 'Reverts semicolon insertion in a single undo step',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3060',
        date: '2026-02-17',
        tags: ['bugfix', 'editor', 'undo', 'semicolon'],
        tier: 'notable',
      },
      {
        title:
          'Display both release and prerelease jack-in dependency versions',
        description:
          'Updated jack-in dependency version resolution to fetch the latest release and prerelease versions instead of stopping at the first cached entry. When a prerelease exists, the UI lists both the latest stable release and prerelease side by side.',
        impact:
          'Shows both stable and prerelease dependency versions during jack-in startup',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3051',
        date: '2026-02-15',
        tags: ['enhancement', 'jack-in', 'dependencies', 'version-resolution'],
        tier: 'notable',
      },
      {
        title: 'Fix error instrumentation via command palette',
        description:
          'Added richer context to breakpoint instrumentation errors, fixed token cursor initialization, corrected document symbol handling, and added debugging examples in projectless test fixtures.',
        impact:
          'Makes command-palette breakpoint instrumentation failures easier to diagnose',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3058',
        date: '2026-02-17',
        tags: ['bugfix', 'debugging', 'breakpoints', 'command-palette'],
        tier: 'notable',
      },
      {
        title: 'Fix projectless REPL deps.edn discovery',
        description:
          'Fixed `deps.edn` detection for projectless REPLs by correcting the `cljCommandLine` condition, removing a redundant `stat` call, and adding integration tests in projectless fixtures.',
        impact: 'Finds `deps.edn` reliably when starting a projectless REPL',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3057',
        date: '2026-02-16',
        tags: ['bugfix', 'repl', 'deps-edn', 'integration-tests'],
        tier: 'notable',
      },
      {
        title: 'Toggle line comments with indent preservation',
        description:
          'Added a structural toggle-comment command that inserts line comments while keeping paredit parentheses and form structure intact, with keybinding wiring and integration tests.',
        impact:
          'Preserves paredit form integrity and indentation when toggling line comments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3047',
        date: '2026-02-16',
        tags: ['enhancement', 'comments', 'indentation', 'editor'],
        tier: 'featured',
      },
      {
        title: 'Migrate to cljfmt 0.16.0',
        description:
          'Upgraded `cljfmt` from 0.13.1 to 0.16.0 and migrated the formatter to `cljfmt` native alignment. Removed over 4,600 lines of legacy `pez-cljfmt` and `pez-rewrite-clj` code and added unit tests for `align-associative` conversion.',
        impact:
          'Deletes 4,600+ lines of forked formatter code and brings in two years of upstream cljfmt fixes',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3048',
        date: '2026-02-13',
        tags: [
          'refactoring',
          'formatting',
          'cljfmt',
          'code-cleanup',
          'major-upgrade',
        ],
        tier: 'featured',
      },
      {
        title: 'Add default pair form support for js-interop library',
        description:
          'Added paredit pair-form support for `applied-science/js-interop`: vector-binding pairs for `applied-science.js-interop/let` and flat pairs for `applied-science.js-interop/assoc!` and `applied-science.js-interop/obj`, including aliased calls such as `j/let` and `j/assoc!`, with unit tests.',
        impact:
          'Supports grow-selection and drag-sexp on `js-interop` binding and object forms in ClojureScript',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3045',
        date: '2026-02-11',
        tags: [
          'enhancement',
          'paredit',
          'js-interop',
          'pair-forms',
          'clojurescript',
        ],
        tier: 'minor',
      },
      {
        title: 'Add threading macro alias resolution and Promesa pair defaults',
        description:
          'Added namespace alias resolution for threading macros so pair forms and threading macros work when called through aliases such as `p/->` for `promesa.core/->`. Added default pair forms for `promesa.core/plet`, `loop`, `doseq`, and `with-redefs`, plus threading support for `promesa.core/->` and `promesa.core/->>`.',
        impact:
          'Supports pair-aware paredit editing on aliased threading macros and Promesa async forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3032',
        date: '2026-02-11',
        tags: [
          'enhancement',
          'paredit',
          'threading',
          'promesa',
          'alias-resolution',
        ],
        tier: 'minor',
      },
      {
        title: 'Fix forward delete for discard comment tokens',
        description:
          'Fixed forward delete to remove the entire `#_` discard token in a single keypress when the cursor sits at its start, instead of deleting only `#` and requiring a second keypress.',
        impact: 'Deletes `#_` discard tokens in one forward-delete keypress',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3043',
        date: '2026-02-11',
        tags: ['bugfix', 'structural-editing', 'discard-comments', 'delete'],
        tier: 'notable',
      },
      {
        title: 'Fix backspace for discard comment tokens',
        description:
          'Fixed backspace to delete the entire `#_` discard token in a single keypress when the cursor sits immediately after it, instead of jumping over it like a structural delimiter.',
        impact:
          'Deletes `#_` discard tokens in one backspace keypress instead of skipping over them',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3042',
        date: '2026-02-11',
        tags: ['bugfix', 'structural-editing', 'discard-comments', 'backspace'],
        tier: 'notable',
      },
      {
        title: 'Fix jack-in dependencies not finding latest versions',
        description:
          'Removed the early return when jack-in dependencies were already cached so Calva always refreshes version metadata from Clojars, surfacing newer releases such as nrepl 1.5.2 instead of a stale 1.5.1.',
        impact:
          'Refreshes jack-in dependency versions from Clojars instead of serving stale cached releases',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3039',
        date: '2026-02-11',
        tags: ['bugfix', 'jack-in', 'dependencies', 'clojars'],
        tier: 'notable',
      },
      {
        title: 'Fix deletion after Ctrl+Backspace in line comments',
        description:
          'Fixed the backspace handler to skip custom Ctrl+Backspace interception inside line comments, where it previously blocked subsequent deletions.',
        impact:
          'Restores normal deletion after pressing Ctrl+Backspace inside line comments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3038',
        date: '2026-02-11',
        tags: ['bugfix', 'comments', 'keyboard-shortcuts', 'deletion'],
        tier: 'notable',
      },
      {
        title: 'Fix text garbling when typing before indentation finishes',
        description:
          'Fixed a race condition where typing before indentation ran garbled text and moved the cursor. Added `calculateIndentEdit()` to return `TextEdit` objects instead of mutating the document directly, increased the debounce delay from 250ms to 400ms, and updated `FormatOnTypeEditProvider` while keeping backward compatibility with the previous indent engine.',
        impact:
          'Stops text garbling and cursor jumps during fast typing while auto-indentation runs',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3034',
        date: '2026-02-06',
        tags: [
          'bugfix',
          'indentation',
          'formatting',
          'race-condition',
          'cursor-position',
        ],
        tier: 'featured',
      },
      {
        title: 'Add user-customizable pair forms and threading macros',
        description:
          'Added configuration for custom pair forms and threading macros via the VS Code Settings UI, JSON settings, and `config.edn`. Implemented `createPareditConfig` to merge custom definitions with built-in defaults.',
        impact:
          'Lets users configure pair-aware editing for project-specific macros through VS Code settings or `config.edn`',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3015',
        date: '2026-02-04',
        tags: [
          'enhancement',
          'paredit',
          'configuration',
          'customization',
          'settings-ui',
        ],
        tier: 'featured',
      },
      {
        title: 'Refactor structural prefix deletion for consistency',
        description:
          "Unified backward and forward structural prefix deletion for `'` and `#`, splitting `backspace` and `deleteForward` into smaller helper functions.",
        impact:
          "Makes forward and backward deletion behave identically on `'` and `#` reader prefixes",
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3022',
        date: '2026-02-04',
        tags: ['refactoring', 'paredit', 'structural-editing', 'consistency'],
        tier: 'minor',
      },
      {
        title: 'Fix quote prefix deletion after quoted lists',
        description:
          "Fixed structural `backspace` and `deleteForward` so quote prefixes directly before quoted forms (such as `'()|`) can be deleted, with unit tests for quoted lists, nested quoted lists, and quoted vectors.",
        impact:
          'Allows deleting quote prefixes adjacent to quoted lists and vectors without breaking paredit',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3023',
        date: '2026-02-04',
        tags: ['bugfix', 'paredit', 'structural-editing', 'quotes'],
        tier: 'minor',
      },
      {
        title: 'Fix slurping with ignored or commented expressions',
        description:
          'Fixed forward and backward slurp on forms prefixed with `#_` by updating `forwardSexp` and `backwardSexp` in `token-cursor.ts` to treat `#_(form)` as a single s-expression unit instead of separate tokens.',
        impact:
          'Keeps `#_` attached to its target form when slurping forward or backward',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3024',
        date: '2026-02-04',
        tags: ['bugfix', 'paredit', 'slurp', 'ignore-comments'],
        tier: 'featured',
      },
      {
        title: 'Fix slurp backward with ignored or commented expressions',
        description:
          'Fixed backward slurp cursor positioning when the previous form is preceded by `#_` by checking for a leading `#_` marker after `backwardSexp`.',
        impact:
          'Positions the cursor ahead of `#_` when slurping backward over ignored forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3026',
        date: '2026-02-04',
        tags: ['bugfix', 'paredit', 'slurp', 'ignore-comments'],
        tier: 'minor',
      },
      {
        title: 'Fix pair detection in regular vectors inside let body',
        description:
          'Fixed regular vectors inside `let` bodies being treated as binding pair forms during grow-selection and drag-sexp by comparing vector opening positions against the binding vector.',
        impact:
          'Stops grow-selection and drag-sexp from treating data vectors inside `let` bodies as binding pairs',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3028',
        date: '2026-02-04',
        tags: ['bugfix', 'paredit', 'drag-sexp', 'vectors'],
        tier: 'notable',
      },
      {
        title: 'Add pair selection and drag support for threaded cond->',
        description:
          'Extended pair selection and drag-sexp to handle test/expression pairs inside `cond->` and `cond->>` threading macros, with tests for nested forms such as `cond->` containing `assoc` pairs.',
        impact:
          'Selects and reorders test/expression pairs inside nested `cond->` and `cond->>` forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3019',
        date: '2026-02-02',
        tags: ['enhancement', 'paredit', 'threading', 'pair-forms'],
        tier: 'notable',
      },
      {
        title: 'Fix reader macro hash deletion in backspace and deleteForward',
        description:
          'Updated `backspace` and `deleteForward` to remove reader macro `#` prefixes when the cursor sits directly before or after them, preventing orphaned `#` characters.',
        impact: 'Prevents orphaned `#` characters when deleting reader macros',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3002',
        date: '2026-01-30',
        tags: ['enhancement', 'editor', 'reader-macros'],
        tier: 'minor',
      },
      {
        title: 'Add drag sexp tests for form pairs and triples',
        description:
          'Added test coverage for drag-sexp on pairs and triples across `cond`, `case`, `condp`, and `:let` bindings.',
        impact:
          'Guards drag-sexp pair and triple movement against regressions across conditional and binding forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3004',
        date: '2026-01-30',
        tags: ['testing', 'paredit', 'drag-sexp'],
        tier: 'minor',
      },
      {
        title: 'Add pair and triple selection and dragging for condp',
        description:
          'Extended grow-selection and drag-sexp to recognize test/result pairs, `test :>> fn` triples, and unpaired trailing defaults in `condp` expressions.',
        impact:
          'Lets developers select and reorder `condp` branches as complete pairs or triples',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/2998',
        date: '2026-01-30',
        tags: [
          'enhancement',
          'paredit',
          'selection',
          'drag-sexp',
          'conditionals',
        ],
        tier: 'featured',
      },
      {
        title: 'Add selection and dragging support for case form pairs',
        description:
          'Extended grow-selection and drag-sexp to handle value/result pairs in `case` forms alongside `cond` and `let`.',
        impact:
          'Selects and reorders value/result pairs in `case` forms as single units',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/2997',
        date: '2026-01-30',
        tags: [
          'enhancement',
          'paredit',
          'selection',
          'drag-sexp',
          'conditionals',
        ],
        tier: 'notable',
      },
      {
        title: 'Add selection and dragging support for :let binding pairs',
        description:
          'Extended grow-selection and drag-sexp to recognize `:let` binding pairs inside `for`, `doseq`, and other comprehension forms, expanding through each binding pair before selecting the whole vector.',
        impact:
          'Matches `let` pair selection and dragging behavior inside `:let` comprehension modifiers',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/2989',
        date: '2026-01-30',
        tags: ['enhancement', 'paredit', 'selection', 'drag-sexp', 'bindings'],
        tier: 'notable',
      },
      {
        title: 'Add selection and dragging support for cond form pairs',
        description:
          'Added pair selection and dragging for `cond` test/expression pairs, introducing the `conditionalForms` constant and dynamic offset calculation.',
        impact:
          'Lets developers select and reorder `cond` clauses as test/expression pairs',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/2992',
        date: '2026-01-30',
        tags: [
          'enhancement',
          'paredit',
          'selection',
          'drag-sexp',
          'conditionals',
        ],
        tier: 'notable',
      },
      {
        title:
          'Add selection and dragging support for cond-> and cond->> pairs',
        description:
          'Extended pair selection and dragging to `cond->` and `cond->>` threading forms for test/expression pairs.',
        impact:
          'Lets developers select and reorder test/expression pairs in `cond->` and `cond->>` pipelines',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/2996',
        date: '2026-01-30',
        tags: ['enhancement', 'paredit', 'selection', 'drag-sexp', 'threading'],
        tier: 'notable',
      },
      {
        title: 'Fix slurp forward on empty forms',
        description:
          'Fixed Slurp Forward adding a stray leading space when slurping into empty or whitespace-only forms by omitting the space when the target contains no tokens.',
        impact:
          'Stops Slurp Forward from inserting leading whitespace inside empty forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3005',
        date: '2026-02-02',
        tags: ['bugfix', 'paredit', 'slurp', 'structural-editing'],
        tier: 'minor',
      },
      {
        title: 'Fix slurp backward on empty forms',
        description:
          'Fixed Slurp Backward adding a stray trailing space when slurping into empty or whitespace-only forms by omitting the space when the target contains no tokens.',
        impact:
          'Stops Slurp Backward from inserting trailing whitespace inside empty forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3006',
        date: '2026-02-02',
        tags: ['bugfix', 'paredit', 'slurp', 'structural-editing'],
        tier: 'minor',
      },
      {
        title: 'Add pair-aware support for assoc forms',
        description:
          'Added paredit grow-selection and drag-sexp support for `(assoc map key value ...)` using offset 2 so key/value pairs start after the map argument.',
        impact:
          'Selects and reorders key/value pairs in `assoc` calls as single units',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3009',
        date: '2026-02-02',
        tags: [
          'enhancement',
          'paredit',
          'assoc',
          'pair-forms',
          'structural-editing',
        ],
        tier: 'notable',
      },
      {
        title: 'Add threading macro support for pair forms',
        description:
          'Updated `flatPairForms` to reduce the pair offset by 1 inside `->` threading macros so pair boundaries stay accurate when the first argument is threaded in.',
        impact:
          'Keeps pair selection and dragging accurate for `assoc`, `cond`, and `case` inside `->` pipelines',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3011',
        date: '2026-02-02',
        tags: [
          'enhancement',
          'paredit',
          'threading',
          'pair-forms',
          'structural-editing',
        ],
        tier: 'notable',
      },
      {
        title: 'Consolidate and generalize pair form handling in paredit',
        description:
          'Unified pair-form handling for `let` bindings, `cond` pairs, and keyword modifiers under `PairFormConfig` (`VectorBindingForm`, `KeywordPairForm`, `FlatPairForm`). Generalized triple handling (such as `test :>> expr` in `condp`) and replaced hardcoded `bindingForms` and `conditionalForms` arrays with `defaultPairForms`.',
        impact:
          'Creates the config-driven paredit foundation needed to add custom pair forms without duplicating parser logic',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3012',
        date: '2026-02-01',
        tags: [
          'refactoring',
          'paredit',
          'pair-forms',
          'configuration',
          'infrastructure',
        ],
        tier: 'notable',
      },
    ],
  },
  {
    name: 'clojure-lsp',
    description:
      'A Language Server Protocol implementation for Clojure powering editor features like go-to-definition, refactoring, and code actions across Calva, Emacs, Vim, and more',
    repository: 'https://github.com/clojure-lsp/clojure-lsp',
    website: 'https://clojure-lsp.io',
    technology: ['Clojure', 'Language Server Protocol', 'Developer Tools'],
    stats: {
      category: 'Developer Tools',
    },
    contributions: [
      {
        title: 'Fix cyclic dependency check for :as-alias',
        description:
          'Excluded `:as-alias` requires from the cyclic-dependencies linter graph. Because `:as-alias` creates an alias without loading the target namespace, it cannot form a runtime dependency cycle.',
        impact:
          'Stops false cyclic-dependency errors when using `:as-alias` for type hints or spec aliases without requiring the namespace',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2294',
        date: '2026-05-27',
        tags: ['bugfix', 'linter', 'cyclic-dependencies', 'as-alias'],
        tier: 'notable',
      },
      {
        title: 'Fix cyclic dependencies linter for comment forms',
        description:
          'Excluded `(require ...)` calls inside `(comment ...)` blocks from the cyclic-dependencies graph, since comment forms are never evaluated at load time.',
        impact:
          'Stops the cyclic-dependencies linter from firing on `require` calls placed inside `comment` blocks for REPL use',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2280',
        date: '2026-04-28',
        tags: ['bugfix', 'linter', 'cyclic-dependencies', 'comment-forms'],
        tier: 'notable',
      },
      {
        title:
          'Find definition for fully qualified vars without explicit require',
        description:
          "Added a resolver that looks up unknown namespace usages against loaded analysis so go-to-definition resolves fully qualified symbols such as `clojure.string/join` even when the namespace is not in the file's `:require` block.",
        impact:
          'Resolves go-to-definition for inlined qualified calls and potemkin-imported vars that have no explicit require in the file',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2278',
        date: '2026-04-27',
        tags: ['bugfix', 'find-definition', 'navigation', 'namespaces'],
        tier: 'notable',
      },
      {
        title: 'Navigate to existing deftest instead of duplicating',
        description:
          'Added a `deftest-loc-with-name` helper that finds the first top-level `(deftest <name> ...)` form in the target test file so the "Create test" code action jumps to the existing test instead of inserting a duplicate.',
        impact:
          'Prevents duplicate `deftest` definitions when running "Create test" on a function that already has one',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2275',
        date: '2026-04-26',
        tags: ['bugfix', 'code-actions', 'testing', 'refactoring'],
        tier: 'notable',
      },
      {
        title: 'Preserve existing formatting in add-missing-libspec',
        description:
          'Detected when the first child of `:require` or `:import` sits on the same line as the keyword and preserved that layout during `add-missing-libspec` so auto-clean does not reflow the `ns` block. Updated `ns-inner-blocks-indentation` and `keep-require-at-start` handling to respect existing formatting.',
        impact:
          'Stops `add-missing-libspec` from rewriting unrelated namespace formatting and creating noisy diffs',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2262',
        date: '2026-04-24',
        tags: ['bugfix', 'refactoring', 'namespaces', 'formatting'],
        tier: 'notable',
      },
      {
        title: 'Fix require suggestions crossing language boundaries',
        description:
          'Added a language filter to require suggestions so `.clj` files no longer suggest refers defined only in `.cljs` files and vice versa, while `.cljc` files continue to see both. Added tests for each language combination.',
        impact:
          'Stops invalid cross-dialect require and refer suggestions that fail to resolve at runtime',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2272',
        date: '2026-04-22',
        tags: ['bugfix', 'completions', 'clojurescript', 'cljc'],
        tier: 'notable',
      },
      {
        title: 'Bump clj-kondo to 2026.04.15',
        description:
          'Updated the bundled clj-kondo dependency to 2026.04.15 to include recent upstream linters and bug fixes.',
        impact:
          'Ships the 2026.04.15 clj-kondo analyzer to clojure-lsp users without manual version pinning',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2263',
        date: '2026-04-15',
        tags: ['dependencies', 'clj-kondo'],
        tier: 'minor',
      },
    ],
  },
  {
    name: 'Kit',
    description:
      'A lightweight, modular framework for building scalable Clojure web applications. Contributions span the main framework, the modules registry, and the documentation site.',
    repository: 'https://github.com/kit-clj/kit',
    website: 'https://kit-clj.github.io/',
    logo: '/src/assets/kit.png',
    technology: ['Clojure', 'ClojureScript', 'Web Framework', 'Reagent'],
    stats: {
      category: 'Web Framework',
    },
    contributions: [
      {
        title: 'Add static resource revalidation and immutable caching',
        description:
          'Added cache-control middleware to the application template: static responses with `Last-Modified` are revalidated with `no-cache`, while filenames containing a 32-character content hash receive a one-year immutable cache header. Preserves explicit `Cache-Control` headers and includes regression tests.',
        impact:
          'Prevents browsers from serving stale static files after deployment while caching fingerprinted assets without repeated requests',
        prLink: 'https://github.com/kit-clj/kit/pull/194',
        date: '2026-11-06',
        tags: ['bugfix', 'caching', 'middleware', 'static-assets', 'testing'],
        tier: 'notable',
      },
      {
        title: 'Add content-hashed ClojureScript modules',
        description:
          'Configured content-hashed module filenames for production ClojureScript builds and added an `app-script` Selmer tag that resolves the bundle path from the shadow-cljs build manifest. Loads the generated namespace at startup while keeping `/js/app.js` in development.',
        impact:
          'Gives each production bundle a content-specific URL so deployments serve matching JavaScript with immutable caching',
        prLink: 'https://github.com/kit-clj/modules/pull/48',
        date: '2026-11-06',
        tags: ['clojurescript', 'shadow-cljs', 'caching', 'selmer', 'modules'],
        tier: 'notable',
      },
      {
        title: 'Separate ClojureScript development and production builds',
        description:
          'Split shadow-cljs configuration into development and production builds, writing watch output to `resources/public/js` and release output to `target/classes/cljsbuild/public/js`. Updated the release task to build `app-prod`, clear stale packaged JavaScript, and copy compiled assets to the public classpath directory across kit-clj/modules#46 and kit-clj/kit#178.',
        impact:
          'Keeps development build artifacts out of version control and packages production JavaScript into the release build',
        prLink: 'https://github.com/kit-clj/modules/pull/46',
        date: '2026-04-28',
        tags: ['bugfix', 'clojurescript', 'shadow-cljs', 'build', 'modules'],
        tier: 'notable',
      },
      {
        title: 'Fix Ring response helper in generated handlers',
        description:
          'Replaced calls to the nonexistent `ring.util.http-response/content-type` with `ring.util.response/content-type` in the generated handler template for 404, 405, and 406 responses.',
        impact:
          'Fixes an unresolved response helper that stopped generated handlers from compiling',
        prLink: 'https://github.com/kit-clj/kit/pull/179',
        date: '2026-04-28',
        tags: ['bugfix', 'ring', 'templates'],
        tier: 'minor',
      },
      {
        title: 'Add Reagent module with React 19 support',
        description:
          'Added the `:kit/reagent` module to scaffold Reagent UIs on React 19 via `reagent.dom.client`. Spans kit-clj/modules#45 (module config and README), kit-clj/kit#177 (React 19 and Reagent 2.0.1 bump), and kit-clj/kit-clj.github.io#76 (modules page and ClojureScript guide updates noting the legacy `reagent.dom/render` API).',
        impact:
          'Scaffolds Kit ClojureScript apps directly on React 19 and Reagent 2 via the modules registry',
        prLink: 'https://github.com/kit-clj/modules/pull/45',
        date: '2026-04-17',
        tags: [
          'new-feature',
          'reagent',
          'react-19',
          'modules',
          'clojurescript',
          'documentation',
        ],
        tier: 'featured',
      },
      {
        title: 'Update reitit and ring-core dependencies',
        description:
          'Bumped `reitit` and `ring-core` to current versions in the Kit framework dependencies.',
        impact:
          'Keeps Kit projects on current releases of their core HTTP libraries',
        prLink: 'https://github.com/kit-clj/kit/pull/176',
        date: '2026-04-16',
        tags: ['dependencies', 'reitit', 'ring'],
        tier: 'minor',
      },
    ],
  },
  {
    name: 'Logseq',
    description:
      'A privacy-first, open-source knowledge base that works on top of local plain-text Markdown and Org-mode files',
    repository: 'https://github.com/logseq/logseq',
    website: 'https://logseq.com',
    logo: '/src/assets/logseq.png',
    technology: ['ClojureScript', 'React', 'Electron', 'Knowledge Management'],
    stats: {
      category: 'Productivity',
    },
    contributions: [
      {
        title: 'Restrict autopair parenthesis insertion to valid contexts',
        description:
          'Restricted parenthesis autopairing to trigger only in valid contexts such as after whitespace, preventing stray closing parentheses inside URLs and similar text.',
        impact:
          'Stops unwanted closing parentheses from being inserted while typing URLs or inline text',
        prLink: 'https://github.com/logseq/logseq/pull/7379',
        date: '2022-11-22',
        tags: ['editor', 'UX', 'input-handling'],
        tier: 'notable',
      },
      {
        title: 'Fix task list checkbox toggle behavior',
        description:
          'Fixed edge cases in task list checkbox toggling to preserve casing and switched to safer replacement logic for checkbox state transitions.',
        impact:
          'Preserves task text casing and state consistency when toggling checkboxes',
        prLink: 'https://github.com/logseq/logseq/pull/11079',
        date: '2024-03-06',
        tags: ['bugfix', 'tasks', 'editor'],
        tier: 'notable',
      },
      {
        title: 'Fix image navigation order in maximize mode',
        description:
          'Fixed index calculations in maximize (lightbox) mode so next and previous controls step through images in document order.',
        impact:
          'Steps through maximized images in document order instead of jumping out of sequence',
        prLink: 'https://github.com/logseq/logseq/pull/6068',
        date: '2022-07-26',
        tags: ['bugfix', 'UI', 'images'],
        tier: 'minor',
      },
    ],
  },
  {
    name: 're-frame-query',
    description:
      'A declarative data-fetching and caching library for re-frame, inspired by TanStack Query and RTK Query',
    repository: 'https://github.com/shipclojure/re-frame-query',
    website: 'https://github.com/shipclojure/re-frame-query',
    technology: ['Clojure', 'ClojureScript', 're-frame', 'Data Fetching'],
    stats: {
      category: 'Developer Tools',
    },
    contributions: [
      {
        title: 'Keep cancelled initial queries retryable',
        description:
          'Updated query cancellation to mark an in-flight initial request as stale so a later `ensure-query` retries it while dropping the cancelled response, with regression tests for retry and stale-response protection.',
        impact:
          'Prevents a cancelled first request from leaving the cache permanently stuck and drops late responses from cancelled attempts',
        prLink: 'https://github.com/shipclojure/re-frame-query/pull/5',
        date: '2026-08-20',
        tags: ['bugfix', 'query-cancellation', 'cache-retry', 'testing'],
        tier: 'featured',
      },
      {
        title: 'Restore never-fetched queries to idle after cancellation',
        description:
          'Added cancellation status handling so a query that never received a successful response returns to `:idle` instead of staying stuck at `:loading`, while queries with a prior success or error keep their finished status.',
        impact:
          'Resets cancelled initial loads back to `:idle` so callers can detect and retry them',
        prLink: 'https://github.com/shipclojure/re-frame-query/pull/5',
        date: '2026-08-20',
        tags: ['bugfix', 'query-cancellation', 'query-status', 'testing'],
        tier: 'notable',
      },
      {
        title: 'Add request attempt IDs and query cancellation',
        description:
          'Co-authored request-attempt identity tracking that tags every query attempt with a `:request-id` so older in-flight responses cannot overwrite newer data. Added `cancel-query` on the same supersession mechanism with request metadata and regression tests for regular and infinite queries.',
        impact:
          'Protects cached data from stale response races and gives applications an explicit way to cancel in-flight queries',
        prLink:
          'https://github.com/shipclojure/re-frame-query/commit/34acd49ac176e065234e771a164419179f0d58de',
        date: '2026-08-14',
        tags: [
          'new-feature',
          'query-cancellation',
          'request-identity',
          'concurrency',
        ],
        tier: 'featured',
      },
    ],
  },
  {
    name: 'cljdoc-analyzer',
    description:
      'The analyzer behind cljdoc that reads a library namespaces and docstrings to build its documentation',
    repository: 'https://github.com/cljdoc/cljdoc-analyzer',
    website: 'https://cljdoc.org',
    technology: ['Clojure', 'ClojureScript', 'Documentation'],
    stats: {
      category: 'Developer Tools',
    },
    contributions: [
      {
        title: 'Support npm default-export requires in CLJS analysis',
        description:
          'Stubbed the base module for string requires that access a JS module member via `module$default` so ClojureScript libraries wrapping npm packages no longer fail analysis. Added a fixture and regression test. Resolves #135.',
        impact:
          'Lets ClojureScript libraries that import npm default exports publish browsable docs on cljdoc',
        prLink: 'https://github.com/cljdoc/cljdoc-analyzer/pull/135',
        date: '2026-06-07',
        tags: ['clojurescript', 'bugfix', 'npm-interop'],
        tier: 'notable',
      },
    ],
  },
];

// Helper function to get all contributions sorted by date
export function getAllContributions(): Array<
  Contribution & { projectName: string; projectRepo: string }
> {
  return projects
    .flatMap((project) =>
      project.contributions.map((contrib) => ({
        ...contrib,
        projectName: project.name,
        projectRepo: project.repository,
      })),
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Helper function to get contribution stats
export function getContributionStats() {
  const totalProjects = projects.length;
  const totalContributions = projects.reduce(
    (sum, project) => sum + project.contributions.length,
    0,
  );
  const technologies = Array.from(
    new Set(projects.flatMap((p) => p.technology)),
  );

  const featured = projects.reduce(
    (sum, project) =>
      sum + project.contributions.filter((c) => c.tier === 'featured').length,
    0,
  );

  return {
    totalProjects,
    totalContributions,
    technologies,
    featured,
  };
}

// Helper to get contributions by tier
export function getContributionsByTier(projectContributions: Contribution[]) {
  return {
    featured: projectContributions.filter((c) => c.tier === 'featured'),
    notable: projectContributions.filter((c) => c.tier === 'notable'),
    minor: projectContributions.filter((c) => c.tier === 'minor' || !c.tier),
  };
}

/*
 * Sort contributions by tier (featured > notable > minor) and then by date (newest first)
 * This ensures that featured contributions are always shown at the top, followed by notable and minor contributions, with the most recent contributions appearing first within each tier.
 */
export function sortContributionsByDate(contributions: Contribution[]) {
  const tierOrder = { featured: 1, notable: 2, minor: 3 };
  return contributions.sort((a, b) => {
    const tierComparison =
      (tierOrder[a.tier || 'minor'] || 3) - (tierOrder[b.tier || 'minor'] || 3);
    if (tierComparison !== 0) {
      return tierComparison; // Sort by tier first
    }
    return new Date(b.date).getTime() - new Date(a.date).getTime(); // Then sort by date
  });
}
