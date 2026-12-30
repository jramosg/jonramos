/**
 * Open Source Contributions
 * Grouped by project for professional presentation
 */

import type { ImageMetadata } from 'astro';
import cljKondoLogo from '@/assets/clj-kondo.png';
import calvaLogo from '@/assets/calva.png';
import kitLogo from '@/assets/kit.png';
import logseqLogo from '@/assets/logseq.png';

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
  logo?: ImageMetadata;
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
    logo: cljKondoLogo,
    technology: ['Clojure', 'Static Analysis', 'Linting'],
    stats: {
      category: 'Developer Tools',
    },
    contributions: [
      {
        title: 'New Linter: if-x-x-y',
        description:
          'Introduced a new linter `:if-x-x-y` that suggests replacing `(if x x y)` with `(or x y)` when the condition is a simple symbol. Disabled by default; ships with documentation, configuration entry, and tests covering the pattern as well as false-positive guards. Resolves #2062.',
        impact:
          'Surfaces an idiomatic-Clojure simplification across codebases — turning a common defensive `(if x x default)` pattern into the equivalent but clearer `(or x default)`',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2831',
        date: '2026-05-21',
        tags: ['linter', 'new-feature', 'idiomatic-clojure'],
        tier: 'featured',
      },
      {
        title: 'Remove Redundant Ignore for Discouraged Var',
        description:
          'Removed an unnecessary `#_:clj-kondo/ignore` directive on the regex memoization helper. The discouraged-var warning it suppressed no longer applies, so the ignore was dead code.',
        impact:
          'Cleans up dead lint suppression and prevents the ignore from masking future discouraged-var regressions in that helper',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2820',
        date: '2026-05-21',
        tags: ['cleanup', 'lint-suppression'],
        tier: 'minor',
      },
      {
        title: 'Document Missing :off Linters in Optional Linters Section',
        description:
          'Audited the optional-linters documentation and added the entries that were off-by-default but missing from the docs, so every optional linter is now discoverable from the configuration reference.',
        impact:
          'Makes it easier for users to find and opt into all available linters instead of relying on changelog spelunking',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2832',
        date: '2026-05-06',
        tags: ['documentation', 'linter', 'configuration'],
        tier: 'minor',
      },
      {
        title: 'Fix :unused-excluded-var False Positive with :refer + :rename',
        description:
          'Fixed a false positive where `:refer-clojure :exclude` combined with a `:refer` `:rename` would incorrectly flag the excluded var as unused. The referred-vars map keys by the renamed name while `:name` keeps the original, so the excluded symbol never appeared in the used-vars set. Resolves #2813.',
        impact:
          'Eliminates spurious warnings when shadowing a core var via :exclude and reintroducing it under a different name via :refer + :rename — a common pattern for working around core/library name clashes',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2816',
        date: '2026-04-18',
        tags: ['bugfix', 'linter', 'refer-rename', 'false-positive'],
        tier: 'notable',
      },
      {
        title: 'Fix definterface Methods with Multiple Arities',
        description:
          'Refactored `analyze-defn` to extract a `method-arities-by-name` helper that accumulates all arities per method name and folds the definterface +1 (target object) adjustment inline with `cond->>`. The previous `(into {} meths)` silently dropped earlier entries when a `definterface` declared the same method name with different arities, so only the last arity survived for arity checks. Resolves #2814.',
        impact:
          'Fixes silent loss of arity information for multi-arity definterface methods, restoring accurate arity warnings for the protocol-method-arity linter',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2815',
        date: '2026-04-18',
        tags: ['bugfix', 'definterface', 'arity-checking', 'protocols'],
        tier: 'notable',
      },
      {
        title: 'New Linter: unimplemented-protocol-method-arity',
        description:
          'Introduced a new linter :unimplemented-protocol-method-arity that warns when a protocol or interface method is implemented with an arity that does not match any declared in the protocol. Extended detection to definterface method implementations as well.',
        impact:
          'Catches a class of subtle protocol/interface implementation bugs at lint time that would otherwise surface only at call site',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2804',
        date: '2026-04-14',
        tags: ['linter', 'new-feature', 'protocols', 'arity-checking'],
        tier: 'featured',
      },
      {
        title: 'New Linter: not-nil?',
        description:
          'Added a new linter :not-nil? that suggests using `(some? x)` instead of `(not (nil? x))` for clearer, more idiomatic Clojure. Includes ClojureScript support, configurable level, ignore handling, tests, and documentation.',
        impact:
          'Promotes idiomatic Clojure style and surfaces an easy readability win across codebases',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2789',
        date: '2026-04-14',
        tags: ['linter', 'new-feature', 'idiomatic-clojure'],
        tier: 'featured',
      },
      {
        title: 'Cache Path Separator Regex Pattern',
        description:
          'Replaced repeated `re-pattern` calls in `files-count` and `process-file` with a precomputed `path-separator-pat` regex constant, avoiding redundant pattern compilation on every classpath entry processed.',
        impact:
          'Reduces overhead during classpath analysis on projects with large dependency trees',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2791',
        date: '2026-03-17',
        tags: ['performance', 'classpath'],
        tier: 'minor',
      },
      {
        title: 'Fix Linter-Specific Ignore for Excluded Vars',
        description:
          'Fixed linter-specific ignore metadata (e.g., `#_{:clj-kondo/ignore [:invalid-arity]}`) to correctly respect the specified linters instead of suppressing all linters. Modified `utils/ignored?` to accept an optional linter parameter and updated call sites in `linters.clj` and `analyzer/namespace.clj` to pass linter types. Also extended linter-specific ignore support to inline metadata.',
        impact:
          'Allows developers to selectively suppress specific linter warnings on excluded vars without accidentally silencing unrelated linters',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2771',
        date: '2026-03-03',
        tags: ['bugfix', 'linter', 'ignore-metadata'],
        tier: 'notable',
      },
      {
        title: 'Add Type Support for pmap with Arity Checking',
        description:
          'Added type support for pmap with proper arity checking, enforcing that pmap receives 2 or more arguments. Also refactored map and mapcat to use a shared type definition for consistency and maintainability in type handling.',
        impact:
          'Enables type checking for pmap usage, catching incorrect arities at lint time in parallel map operations',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2766',
        date: '2026-02-01',
        tags: ['type-system', 'concurrency', 'arity-checking'],
        tier: 'notable',
      },
      {
        title: 'New Linter: redundant-declare',
        description:
          'Introduced a new linter :redundant-declare that warns when declare is used after a var is already defined in the same namespace. Updated documentation and configuration to include this new linter with comprehensive tests to ensure correct functionality and behavior.',
        impact:
          'Prevents redundant declare statements and improves code clarity',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2769',
        date: '2026-02-09',
        tags: ['linter', 'new-feature', 'declarations'],
        tier: 'featured',
      },
      {
        title: 'Add Type Support for Future-Related Functions',
        description:
          'Introduced comprehensive type support for functions related to futures, including future, future-call, future-done?, future-cancel, and future-cancelled?. Added tests to ensure correct linting behavior for these types.',
        impact:
          'Enhances type system coverage for concurrent programming, enabling better static analysis of future-based code',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2765',
        date: '2025-02-01',
        tags: ['type-system', 'concurrency', 'futures', 'testing'],
        tier: 'notable',
      },
      {
        title:
          'Performance Improvement: Refactor lint-cond-constants! to Eliminate sexpr Usage',
        description:
          'Refactored the lint-cond-constants! function to remove expensive sexpr usage, improving performance in linting operations.',
        impact:
          'Enhances linting speed and efficiency for conditional expressions',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2759',
        date: '2026-01-25',
        tags: ['performance', 'refactor', 'linting'],
        tier: 'notable',
      },
      {
        title: 'Fix False Positive for Throw with String in CLJS',
        description:
          'Fixed a false positive where throwing a string in ClojureScript would incorrectly trigger a type mismatch warning.',
        impact:
          'Improves accuracy of type checking for throw expressions in CLJS',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2763',
        date: '2026-01-25',
        tags: ['bugfix', 'cljs', 'type-checking'],
        tier: 'minor',
      },
      {
        title: 'New Linter: aliased-referred-var',
        description:
          'Implemented a new linter :aliased-referred-var that warns when a var is both referred and accessed via an alias in the same namespace.',
        impact: 'Prevents namespace confusion and improves code clarity',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2736',
        date: '2026-01-19',
        tags: ['linter', 'new-feature', 'namespaces'],
        tier: 'featured',
      },
      {
        title: 'New Linter: is-message-not-string',
        description:
          'Created a linter :is-message-not-string that warns when clojure.test/is receives a non-string message argument.',
        impact:
          'Enhances testing code quality by enforcing string messages in assertions',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2752',
        date: '2026-01-19',
        tags: ['linter', 'new-feature', 'testing'],
        tier: 'featured',
      },
      {
        title: 'Fix def + defmethod :def-fn Warning Location',
        description:
          'Ensured that def + defmethod combinations trigger :def-fn warnings with valid source locations.',
        impact: 'Improves accuracy of location reporting for def-fn linter',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2757',
        date: '2026-01-19',
        tags: ['bugfix', 'linter', 'location'],
        tier: 'minor',
      },
      {
        title: 'Enhance unused-excluded-var Linter with Location Metadata',
        description:
          'Added location metadata to excluded vars in ns-unmap for the unused-excluded-var linter.',
        impact: 'Fixes location reporting for unused exclusions',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2754',
        date: '2026-01-19',
        tags: ['enhancement', 'linter', 'metadata'],
        tier: 'minor',
      },
      {
        title: 'Fix Gensym Bindings in Nested Syntax Quotes',
        description:
          'Fixed recognition of gensym bindings in nested syntax quotes for proper analysis.',
        impact: 'Improves macro analysis accuracy',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2751',
        date: '2026-01-19',
        tags: ['bugfix', 'macros', 'analysis'],
        tier: 'minor',
      },
      {
        title: 'Fix Primitive Array Class Syntax Recognition',
        description:
          'Resolved regression where primitive array class syntax (e.g., byte/1, int/2) was not recognized in type checking.',
        impact: 'Enables proper type checking for Clojure 1.12 array syntax',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2748',
        date: '2026-01-19',
        tags: ['bugfix', 'type-checking', 'clojure-1.12'],
        tier: 'notable',
      },
      {
        title: 'Extend equals-expected-position Linter to not=',
        description:
          'Extended the :equals-expected-position linter to also warn for not= when the expected value is not first.',
        impact: 'Improves consistency in equality checks',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2740',
        date: '2026-01-19',
        tags: ['enhancement', 'linter', 'equality'],
        tier: 'minor',
      },
      {
        title: 'Fix False Positive for Throw in CLJS with Non-Throwable Values',
        description:
          'Fixed false positive warnings for throw in ClojureScript when throwing non-throwable values.',
        impact: 'Reduces false warnings in CLJS throw expressions',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2750',
        date: '2026-01-19',
        tags: ['bugfix', 'cljs', 'throw'],
        tier: 'minor',
      },
      {
        title: 'Enhance unreachable-code Linter for Reader Conditionals',
        description:
          'Updated the unreachable-code linter to warn when :default does not come last in reader conditionals.',
        impact: 'Catches unreachable code in conditional reader forms',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2738',
        date: '2026-01-19',
        tags: ['enhancement', 'linter', 'reader-conditionals'],
        tier: 'notable',
      },
      {
        title: 'Add duplicate refer linter and tests',
        description:
          'Introduce a new linter `:duplicate-refer` that warns on duplicate entries in `:refer` vectors within `:require` statements. This change includes documentation updates and tests to ensure proper functionality of the new linter.',
        impact:
          'Improves code quality by detecting duplicate references in namespace requires',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2737',
        date: '2026-01-14',
        tags: ['linter', 'new-feature', 'code-quality'],
        tier: 'featured',
      },
      {
        title: 'New Linter: unused-excluded-var',
        description:
          'Implemented a new linter to warn on unused vars in :refer-clojure :exclude, helping developers maintain cleaner code by identifying unnecessary exclusions.',
        impact: 'Improves code quality by detecting redundant exclusions',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2679',
        date: '2025-12-31',
        tags: ['linter', 'code-quality', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'New Linter: destructured-or-always-evaluates',
        description:
          'Created a linter to warn on s-expressions in :or defaults in map destructuring, preventing common pitfalls where developers expect lazy evaluation but get eager evaluation.',
        impact:
          'Prevents subtle bugs in destructuring patterns that are hard to debug',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2702',
        date: '2025-12-31',
        tags: ['linter', 'bug-prevention', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'New Linter: unquote-not-syntax-quoted',
        description:
          'Developed a linter to warn on ~ and ~@ usage outside syntax-quote (`), catching common macro-related mistakes early in development.',
        impact:
          'Reduces macro-related errors and improves developer experience',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2681',
        date: '2025-12-18',
        tags: ['linter', 'macros', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'New Linter: unresolved-excluded-var',
        description:
          'Built a linter to warn on non-existing vars in :refer-clojure :exclude, preventing typos and references to non-existent symbols.',
        impact: 'Catches namespace configuration errors at analysis time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2675',
        date: '2025-12-22',
        tags: ['linter', 'validation', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Array Type System Support',
        description:
          'Added comprehensive type checking support for array operations including to-array, alength, aget, aset, and aclone functions. Introduced new array type for better static analysis.',
        impact:
          'Enables type checking for Java array interop operations, catching type errors at lint time',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2697',
        date: '2025-12-29',
        tags: ['type-system', 'java-interop', 'static-analysis'],
        tier: 'featured',
      },
      {
        title: 'Enhanced Type Checking for Collections',
        description:
          'Extended type checking support to sorted-map-by, sorted-set, and sorted-set-by functions, improving static analysis coverage for sorted collection operations.',
        impact:
          'Better type inference and error detection for sorted collection usage',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2694',
        date: '2025-12-27',
        tags: ['type-system', 'collections'],
        tier: 'notable',
      },
      {
        title: 'Fix Unexpected Recur False Positive',
        description:
          'Fixed false positive :unexpected-recur warning when recur is used inside clojure.core.match/match expressions, improving accuracy of control flow analysis.',
        impact:
          'Eliminates false warnings in legitimate recur usage with pattern matching',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2672',
        date: '2025-12-16',
        tags: ['bugfix', 'control-flow'],
        tier: 'minor',
      },
      {
        title: 'Namespaced Maps Analysis',
        description:
          'Implemented analysis to report unresolved namespace for namespaced maps with unknown aliases, catching configuration errors in namespaced keyword usage.',
        impact: 'Better error reporting for namespaced map syntax',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2686',
        date: '2025-12-20',
        tags: ['analysis', 'namespaces'],
        tier: 'notable',
      },
      {
        title:
          'Ratio Type Support with Numerator and Denominator functions type checking',
        description:
          "Add comprehensive :ratio type support to clj-kondo's type system, enabling type checking for the numerator and denominator functions.",
        impact:
          'Improves type safety when working with ratios in Clojure code.',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2684',
        date: '2025-12-20',
        tags: ['type-system', 'ratio', 'static-analysis', 'core-functions'],
        tier: 'notable',
      },
      {
        title: 'Type Support for repeatedly function',
        description: 'Added type definitions for repeatedly.',
        impact: 'More comprehensive type checking across Clojure core library',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2674',
        date: '2025-12-16',
        tags: ['type-system', 'core-functions'],
        tier: 'minor',
      },
      {
        title: 'Fix `:refer-clojure :exclude` handling for ignored vars',
        description:
          'Improved handling of `:refer-clojure :exclude` to properly ignore elements with `#_clj-kondo/ignore` metadata.',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2717',
        date: '2026-01-08',
        tier: 'minor',
      },
      {
        title: 'New Linter: Condition Always True for clojure.test/is',
        description:
          'Implemented a linter to warn on literals and constants used in clojure.test/is forms that always evaluate to true, preventing common testing mistakes.',
        impact:
          'Improves test reliability by catching always-true conditions in assertions',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2722',
        date: '2026-01-08',
        tags: ['linter', 'testing', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Type Checking Support for Clojure Test Functions',
        description:
          'Added comprehensive type checking for clojure.test functions like is, testing, deftest, etc., enabling static analysis to catch type mismatches in test code.',
        impact:
          'Enhances type safety in testing code, preventing runtime type errors',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2706',
        date: '2026-01-08',
        tags: ['type-system', 'testing', 'static-analysis'],
        tier: 'notable',
      },
      {
        title: 'New Linter: Redundant Format',
        description:
          'Implemented a linter to warn when format strings are used without any format specifiers, indicating potential misuse of formatting functions.',
        impact:
          'Helps developers identify unnecessary use of format functions, improving code clarity',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2716',
        date: '2026-01-08',
        tags: ['linter', 'formatting', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Fix regression for unused binding warnings',
        description:
          "Resolved a regression causing false positives for unused binding warnings in `~'~` unquote expressions.",
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2715',
        date: '2026-01-07',
        tier: 'minor',
      },
      {
        title: 'Fix unused value linter for `defmethod` bodies',
        description:
          'Updated the unused value linter to allow unused values in `defmethod` bodies.',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2714',
        date: '2026-01-06',
        tier: 'minor',
      },
      {
        title: 'Add class type and type checking support',
        description:
          'Introduce a new type `class` and enhance type checking for class-related functions including `instance?`, `cast`, `class`, `make-array`, `bases`, and `supers`. This improves type safety and error reporting for functions that require class arguments, ensuring better validation during linting.',
        impact:
          'Improves type safety and error reporting for class-related functions',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2725',
        date: '2026-01-10',
        tags: ['type-system', 'class', 'static-analysis'],
        tier: 'featured',
      },
      {
        title: 'Add type inst and support for inst-ms types',
        description:
          'Introduced a new type `inst` and enhanced type checking for `inst-ms` and `inst-ms*`. These changes ensure that these types are correctly handled in the linter, improving type safety and providing clearer error messages for type mismatches.',
        impact:
          'Improves type safety and error reporting for instant and millisecond types in Clojure code.',
        prLink: 'https://github.com/clj-kondo/clj-kondo/pull/2733',
        date: '2026-01-14',
        tags: ['type-system', 'inst', 'static-analysis', 'bugfix'],
        tier: 'notable',
      },
      {
        title: 'Rename Linter for Unresolved Excluded Vars',
        description:
          'Renamed the linter from :refer-clojure-exclude-unresolved-var to :unresolved-excluded-var for consistency across the codebase. Updated references in documentation, configuration, and test files.',
        impact:
          'Improves naming consistency and maintainability in linter definitions',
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
        title: 'Fix split-keypairs Inserting Newline Before First Map Key',
        description:
          'Fixed `:split-keypairs-over-multiple-lines?` to no longer insert a stray newline before the first key in a map. The `map-key-without-line-break?` predicate now also requires the key to have a left sibling, so the leading position is excluded from line-break insertion.',
        impact:
          'Eliminates a spurious blank-line artifact when splitting key-pairs, producing the expected map layout',
        prLink: 'https://github.com/weavejester/cljfmt/pull/409',
        date: '2026-04-01',
        tags: ['bugfix', 'formatting', 'split-keypairs'],
        tier: 'notable',
      },
      {
        title: 'Validate Symbol Key Syntax in Configuration Maps',
        description:
          'Added validation for symbol-keyed configuration maps (e.g. `:aligned-forms`, `:extra-blank-line-forms`) so malformed keys are reported with a clear error instead of silently producing wrong output. Resolves issue #405.',
        impact:
          'Catches typos and quoting mistakes in cljfmt configuration up front instead of letting them silently disable formatting rules',
        prLink: 'https://github.com/weavejester/cljfmt/pull/406',
        date: '2026-04-01',
        tags: ['validation', 'configuration', 'error-handling'],
        tier: 'notable',
      },
      {
        title: 'Fix README Examples for Symbol-Keyed Configuration Options',
        description:
          "Corrected README examples for `:aligned-forms` and `:extra-blank-line-forms` to use bare symbols (`{let #{0}}`, `{cond :all}`) instead of quoted symbols (`{'let #{0}}`), matching the format the configuration loader actually accepts.",
        impact:
          'Prevents users from copy-pasting documentation examples that would not parse correctly',
        prLink: 'https://github.com/weavejester/cljfmt/pull/407',
        date: '2026-03-27',
        tags: ['documentation', 'configuration'],
        tier: 'minor',
      },
      {
        title: 'Cache find-namespace Result Across Formatting Passes',
        description:
          'Cached the namespace name under a `::ns-name` opts key so `indent`, `align-form-columns`, and other passes reuse it instead of each re-running `find-namespace` over the same form. Both `indent` and `align-form-columns` now check the cached value first before falling back to discovery.',
        impact:
          'Removes redundant namespace lookups from the hot path, speeding up formatting on files where multiple passes touch the same form',
        prLink: 'https://github.com/weavejester/cljfmt/pull/402',
        date: '2026-03-18',
        tags: ['performance', 'optimization', 'namespaces'],
        tier: 'notable',
      },
      {
        title: 'Add :max-column-alignment-gap Option',
        description:
          'Introduced a new option :max-column-alignment-gap to limit the maximum number of spaces inserted between a key and its aligned value. This prevents excessive horizontal padding in maps that contain outlier keys while still allowing normal alignment for shorter keys.',
        impact:
          'Gives developers fine-grained control over alignment padding, avoiding unreadable horizontal stretch in maps with long keys',
        prLink: 'https://github.com/weavejester/cljfmt/pull/399',
        date: '2026-02-28',
        tags: ['formatting', 'alignment', 'new-feature', 'configuration'],
        tier: 'featured',
      },
      {
        title: 'Improve Performance of Indent Rules',
        description:
          'Optimized indent rule processing by compiling indent rules once per file instead of once per node, significantly reducing redundant computation during formatting.',
        impact:
          'Substantially improves formatting performance on large files by eliminating repeated rule compilation overhead',
        prLink: 'https://github.com/weavejester/cljfmt/pull/401',
        date: '2026-03-11',
        tags: ['performance', 'indentation', 'optimization'],
        tier: 'notable',
      },
      {
        title: 'Add Support for :refer Indentation Rules',
        description:
          'Added support for indentation rules applied to vars introduced via :refer in namespace declarations. cljfmt now looks up the original module for referred vars and applies any configured indentation rules for the fully-qualified name.',
        impact:
          'Enables correct indentation for referred vars, respecting their original module indentation configuration without requiring repeated per-namespace setup',
        prLink: 'https://github.com/weavejester/cljfmt/pull/393',
        date: '2026-01-22',
        tags: ['formatting', 'indentation', 'namespaces', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Add :blank-lines-separate-alignment? option',
        description:
          'Adds a new configuration option :blank-lines-separate-alignment? that allows column alignment to treat blank lines as group separators. When enabled, alignment groups are separated by blank lines, allowing independent alignment within each group rather than across the entire form. This refactors the column alignment logic to support both the original behavior (aligning across all lines) and the new grouped behavior.',
        impact:
          'Improves readability by visually grouping related items together, allowing independent alignment of related bindings or map entries separately',
        prLink: 'https://github.com/weavejester/cljfmt/pull/381',
        date: '2026-02-12',
        tags: ['formatting', 'alignment', 'new-feature', 'configuration'],
        tier: 'featured',
      },
      {
        title: 'Fix Case-Sensitive Sorting in sort-ns-references',
        description:
          'Fixed the :sort-ns-references? option to perform case-insensitive string sorting, preventing uppercase namespace references from sorting before lowercase ones. Modified the node-sort-string function and added a test case.',
        impact:
          'Improves code formatting consistency by ensuring predictable namespace reference ordering',
        prLink: 'https://github.com/weavejester/cljfmt/pull/389',
        date: '2026-01-20',
        tags: ['bugfix', 'sorting', 'case-insensitive'],
        tier: 'notable',
      },
      {
        title: 'Configurable Column Alignment',
        description:
          'Introduced :align-single-column-lines? configuration option to control column alignment behavior in maps and forms. This prevents excessive horizontal padding when forms contain multi-line values.',
        impact:
          'Improves formatting consistency and readability for complex data structures',
        prLink: 'https://github.com/weavejester/cljfmt/pull/383',
        date: '2025-12-23',
        tags: ['formatting', 'configuration', 'new-feature'],
        tier: 'featured',
      },
      {
        title: 'Ignore .clj config files by default',
        description:
          'Ignore .clj configuration files by default for security. Introduce the :read-clj-config-files? option to opt in to reading .clj config files. When a .clj config file is detected but the option is not enabled, emit a warning and fall back to .edn config files if available.',
        impact:
          'Improves security by avoiding execution of arbitrary Clojure config code while preserving compatibility via an opt-in and fallback to .edn. Provides clearer warnings when .clj files are present.',
        date: '2026-01-28',
        tags: ['security', 'configuration', 'compatibility'],
        prLink: 'https://github.com/weavejester/cljfmt/pull/392',
        tier: 'featured',
      },
      {
        title: 'Add :normalize-newlines-at-file-end? option',
        description:
          ':normalize-newlines-at-file-end? ensures files end with exactly one newline character. When enabled, cljfmt removes multiple trailing blank lines and guarantees a single newline at EOF for consistent file endings.',
        impact:
          'Produces consistent file endings across the codebase, reduces accidental trailing blank lines, and prevents spurious diffs in version control.',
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
    logo: calvaLogo,
    technology: ['TypeScript', 'VS Code Extension', 'Developer Tools'],
    stats: {
      category: 'Developer Tools',
    },
    contributions: [
      {
        title: 'Fix extract-function Command Argument Handling',
        description:
          'Fixed the `extract-function` command to always append selection-end coordinates when invoked, since clojure-lsp destructures those args unconditionally. Without them, a 4-arg call would throw IndexOutOfBoundsException, breaking extract-function when no region was selected.',
        impact:
          'Restores reliable use of the LSP-backed extract-function refactor regardless of selection state',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3174',
        date: '2026-04-23',
        tags: ['bugfix', 'lsp', 'refactoring', 'extract-function'],
        tier: 'notable',
      },
      {
        title: 'Fix Status Bar Stuck on "Launching REPL" After Failed Jack-in',
        description:
          'Updated the status bar to react to jack-in task execution and interruption events so a failed or cancelled jack-in no longer leaves the status bar stuck displaying "Launching REPL".',
        impact:
          'Provides accurate REPL status feedback, eliminating a confusing state that suggested an active connection when none existed',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3177',
        date: '2026-04-18',
        tags: ['bugfix', 'jack-in', 'status-bar', 'repl'],
        tier: 'notable',
      },
      {
        title:
          'Bump cljfmt to 0.16.4 and Fix Format and Align Current Form on Maps',
        description:
          'Updated the `dev.weavejester/cljfmt` dependency to 0.16.4 and fixed Calva\'s "Format and Align Current Form" command for map literals so alignment behaves correctly on top-level maps.',
        impact:
          'Brings in upstream cljfmt fixes and restores expected align-on-current-form behavior for maps',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3170',
        date: '2026-04-16',
        tags: ['bugfix', 'formatting', 'cljfmt', 'alignment'],
        tier: 'notable',
      },
      {
        title: 'Fix Test Name Search Pattern Across nREPL Bencode Transport',
        description:
          'Switched `testNameSearchPattern` from backslash-escaped regex special characters to character-class syntax (e.g. `[?]` instead of `\\?`). Backslashes can be lost or misinterpreted across the nREPL bencode transport layer, causing test discovery to fail for test names containing `?`, `*`, etc.',
        impact:
          'Restores reliable "Run Test Under Cursor" for Clojure test names containing common predicate punctuation',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3152',
        date: '2026-03-28',
        tags: ['bugfix', 'testing', 'nrepl', 'regex'],
        tier: 'minor',
      },
      {
        title: 'Strip Leading #_ When Evaluating Selection',
        description:
          'When the cursor sits at the end of `#_(form)`, evaluate-selection now strips the leading `#_` and sends only `(form)` to the REPL instead of the silently-discarded discard form.',
        impact:
          'Eliminates the surprising no-op when evaluating discard-prefixed forms, making evaluation match user intent',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3143',
        date: '2026-03-17',
        tags: ['bugfix', 'evaluation', 'discard-comments'],
        tier: 'notable',
      },
      {
        title: 'Fix Performance Regression in Rainbow Bracket Highlighting',
        description:
          'Hoisted `vscode.workspace.getConfiguration` for comment-form config out of the per-token highlight loop, reading it once before iterating visible ranges instead of on every token. Resolves a multi-second hang on backward navigation and backspace in large files introduced in 2.0.564.',
        impact:
          'Restores responsive editing in large files, eliminating the multi-second freezes that made navigation unusable',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3127',
        date: '2026-03-14',
        tags: ['bugfix', 'performance', 'highlighting', 'regression'],
        tier: 'notable',
      },
      {
        title: 'Allow Custom Comment Forms',
        description:
          'Added configuration support for custom comment forms, allowing users to define their own comment form patterns that Calva recognizes for structural editing. Resolves issue #3117.',
        impact:
          'Enables library and framework authors to configure custom comment forms for project-specific workflows',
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
        title: 'Current Form Detection for #_ Commented Forms at All Positions',
        description:
          'Extended current form detection to correctly identify `#_` (discard) commented forms regardless of where the cursor is positioned within them. Previously cursor position within the commented form affected whether it was included in the current form selection.',
        impact:
          'Ensures evaluate-current-form and other form-based operations work reliably with discard-commented code at any cursor position',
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
        title: 'Current Form Includes #_ Commented Forms',
        description:
          'Enhanced current form detection to include `#_` (discard) commented forms so that operations like evaluate-current-form correctly identify the full form extent including prefixed discard comments.',
        impact:
          'Fixes current form detection to include discard-commented forms, enabling correct evaluation and structural operations on commented code',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3111',
        date: '2026-03-01',
        tags: ['bugfix', 'current-form', 'discard-comments'],
        tier: 'minor',
      },
      {
        title: 'Fix: Toggle Comments Structurally with Built-in Formatting',
        description:
          'Fixed toggle comment to apply built-in formatting after structurally inserting or removing comment markers, ensuring proper indentation is maintained across the affected form after toggling.',
        impact:
          'Eliminates formatting drift when toggling structural comments, keeping code consistently formatted',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3110',
        date: '2026-02-28',
        tags: ['bugfix', 'comments', 'formatting', 'structural-editing'],
        tier: 'notable',
      },
      {
        title: 'Fix Code Navigation After Starting REPL',
        description:
          'Fixed Ctrl+click (go to definition) code navigation that would fail after starting a REPL session. Resolved by correcting the initialization order and state used when resolving navigation targets.',
        impact:
          'Restores reliable code navigation for developers who use the REPL as part of their workflow',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3104',
        date: '2026-02-25',
        tags: ['bugfix', 'code-navigation', 'repl'],
        tier: 'notable',
      },
      {
        title: 'Customizable Toggle Comment Shortcuts',
        description:
          'Extended the toggleLineCommentCommand to accept arguments so separate keyboard shortcuts can be bound for different commenting styles. This allows users to customize behavior for line comments vs structural ignore commands and resolves issue #3100. Updated associated tests and documentation to reflect new parameters.',
        impact:
          'Gives users flexibility in keybinding comment actions and makes comment toggling more intuitive when using multiple styles.',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3101',
        date: '2026-02-23',
        tags: ['enhancement', 'comments', 'paredit', 'keybindings'],
        tier: 'notable',
      },
      {
        title: 'Fix Toggle Comment Inside Nested Brackets',
        description:
          'Fixed toggle comment behavior when the cursor is positioned inside nested brackets or forms. Previously the comment was applied to the enclosing expression rather than the intended inner form.',
        impact:
          'Ensures toggle comment targets the correct form at any nesting level, reducing unexpected behavior in deeply nested code',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3102',
        date: '2026-02-23',
        tags: ['bugfix', 'comments', 'structural-editing'],
        tier: 'minor',
      },
      {
        title: 'Fix Uncomment When Comment Not in First Column',
        description:
          'Fixed the uncomment operation to correctly handle comment markers that are not in the first column, preserving the proper leading whitespace/indentation when removing `;;` prefixes.',
        impact:
          'Ensures uncomment works correctly regardless of indentation level, preventing indentation errors when removing comments from indented code',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3085',
        date: '2026-02-19',
        tags: ['bugfix', 'comments', 'indentation'],
        tier: 'minor',
      },
      {
        title: 'Fix Toggle Comment on Unformatted Partial Selection',
        description:
          'Fixed toggle comment to work correctly when the selection is a partial, unformatted fragment rather than a complete Clojure form. Previously the operation would produce incorrect results or corrupt indentation in such cases.',
        impact:
          'Makes toggle comment reliable for any selection, including partial or unformatted code fragments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3084',
        date: '2026-02-19',
        tags: ['bugfix', 'comments', 'selection'],
        tier: 'minor',
      },
      {
        title: 'Fix Toggle Comment Off Indent Glitch',
        description:
          'Fixed an indentation glitch that occurred when toggling line comments off (removing `;;` markers). The indentation would shift incorrectly after comment removal, leaving code mis-aligned.',
        impact:
          'Eliminates spurious indentation shifts when removing line comments, keeping code properly formatted',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3082',
        date: '2026-02-19',
        tags: ['bugfix', 'comments', 'indentation'],
        tier: 'minor',
      },
      {
        title: 'Fix Insert Semicolon at Start of File',
        description:
          'Fixed insert semicolon operation when a multi-line form starts at the very beginning of the file (position 0). Previously this edge case caused incorrect semicolon positioning or an error.',
        impact:
          'Ensures insert semicolon works correctly in all file positions including at the start of file',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3075',
        date: '2026-02-19',
        tags: ['bugfix', 'editor', 'semicolon'],
        tier: 'minor',
      },
      {
        title: 'Fix Multi-Line Toggle Comment Structure and Indentation',
        description:
          'Additional fixes for multi-line toggle comment: prevents breaking code structure during comment insertion and handles the edge case where comments share the same column as subsequent code, preserving correct indentation after toggling.',
        impact:
          'Eliminates structural corruption and indentation errors when toggling comments on complex multi-line forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3070',
        date: '2026-02-18',
        tags: ['bugfix', 'comments', 'indentation', 'structural-editing'],
        tier: 'notable',
      },
      {
        title: 'Fix Multi-Line Toggle Comment',
        description:
          'Fixed toggle comment operation on multi-line selections to correctly add and remove line comment markers for each selected line, resolving cases where only the first or last line was affected.',
        impact:
          'Makes toggle comment reliable across multi-line selections, matching expected behavior from other editors',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3068',
        date: '2026-02-18',
        tags: ['bugfix', 'comments', 'selection'],
        tier: 'notable',
      },
      {
        title: 'Fix Evaluate Selection in Comment Context Menu',
        description:
          'Fixed the "Evaluate selection" option in the editor context menu to work correctly when the selection is within or overlaps a comment form.',
        impact:
          'Restores reliable evaluate-selection from the context menu when working with commented code',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3064',
        date: '2026-02-17',
        tags: ['bugfix', 'evaluation', 'comments', 'context-menu'],
        tier: 'minor',
      },
      {
        title: 'Fix Insert Semicolon Breaking Code Structure',
        description:
          'Fixed the insert semicolon operation to avoid breaking surrounding code structure when the cursor is positioned at a location where naive semicolon insertion would split a form.',
        impact:
          'Ensures insert semicolon preserves structural integrity of Clojure forms in all cursor positions',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3062',
        date: '2026-02-17',
        tags: ['bugfix', 'editor', 'semicolon', 'structural-editing'],
        tier: 'minor',
      },
      {
        title: 'Configurable Toggle Comment Behavior',
        description:
          'Added a new configuration option calva.paredit.toggleCommentBehavior with multiple strategies for toggling comments. When text is selected or cursor is in a line comment, toggles line comments as before. When there is no selection, users can choose between: Toggle Ignore (#_) Current Form, Toggle Ignore (#_) Parent Form, or Toggle Comment (;;) Current Line (default). Implemented toggleIgnoreForm function that triggers when appropriate based on user configuration and cursor context. Updated documentation describing all available options.',
        impact:
          'Provides users with powerful and configurable comment toggle strategies, enabling structural commenting with #_ instead of just line comments, improving code organization and readability',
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
        title: 'Fix Undo After Insert Semicolon',
        description:
          'Fixed the insertSemiColon function to perform all edits in a single document model transaction, enabling proper undo behavior. Previously, the semicolon insertion required multiple separate edits that could not be undone as a single operation. Now, inserting and undoing semicolons works seamlessly as an atomic operation.',
        impact:
          'Improves editor UX by ensuring undo works correctly after inserting semicolons, reducing friction in the editing workflow',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3060',
        date: '2026-02-17',
        tags: ['bugfix', 'editor', 'undo', 'semicolon'],
        tier: 'notable',
      },
      {
        title: 'Improve Jack-in Dependencies Resolution',
        description:
          'Enhanced jack-in dependency version resolution to find and display the latest versions (both release and prerelease) instead of stopping at the first cached version. When a prerelease is found, the UI now displays both the latest stable release and prerelease version side by side, giving developers full visibility into available versions.',
        impact:
          'Ensures developers see all available dependency versions during REPL startup and can make informed choices between stable and prerelease versions',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3051',
        date: '2026-02-15',
        tags: ['enhancement', 'jack-in', 'dependencies', 'version-resolution'],
        tier: 'notable',
      },
      {
        title: 'Error Instrumentation via Command Palette',
        description:
          'Improved breakpoint instrumentation error reporting with richer context, fixed token cursor initialization, and corrected document symbol handling. Added debugging examples for projectless test data to validate the workflow.',
        impact:
          'Reduces friction diagnosing command-palette instrumentation failures with clearer errors and better test coverage',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3058',
        date: '2026-02-17',
        tags: ['bugfix', 'debugging', 'breakpoints', 'command-palette'],
        tier: 'notable',
      },
      {
        title: 'Fix Projectless REPL deps.edn Discovery',
        description:
          'Corrected deps.edn detection for projectless REPLs by fixing the cljCommandLine condition and removing a redundant stat call. Added integration test coverage in projectless fixtures.',
        impact:
          'Ensures projectless REPLs find deps.edn reliably, avoiding broken startup configurations',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3057',
        date: '2026-02-16',
        tags: ['bugfix', 'repl', 'deps-edn', 'integration-tests'],
        tier: 'notable',
      },
      {
        title: 'Toggle Line Comments with Indent Preservation',
        description:
          'Added a structural toggle comment command that inserts line comments while preserving paredit structure (parentheses and form integrity). Includes command/keybinding integration and integration tests for the new workflow.',
        impact:
          'Keeps line comment toggles aligned with expected indentation, improving editing consistency',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3047',
        date: '2026-02-16',
        tags: ['enhancement', 'comments', 'indentation', 'editor'],
        tier: 'featured',
      },
      {
        title: 'Migrate cljfmt 0.16.0',
        description:
          "Major migration of Calva's code formatting infrastructure to cljfmt 0.16.0. Updated cljfmt dependency from 0.13.1 to 0.16.0 and migrated formatter to use cljfmt's native alignment capabilities. Removed 4,600+ lines of legacy pez-cljfmt and pez-rewrite-clj code. Added comprehensive tests for align-associative conversion logic to ensure compatibility with new formatting behavior.",
        impact:
          'Massive code reduction and modernization - cleaner codebase with better maintenance, improved reliability through proven library functionality, and access to two years of upstream cljfmt improvements',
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
        title: 'Add Default Pair Form Support for js-interop Library',
        description:
          'Added comprehensive pair form support for the applied-science/js-interop library, enabling paredit operations (grow selection, drag sexp) for js-interop-specific forms. Introduced vector-binding form support for applied-science.js-interop/let and flat pair form support for applied-science.js-interop/assoc! and applied-science.js-interop/obj. Includes support for aliased forms (e.g., j/let, j/assoc!) with comprehensive test coverage.',
        impact:
          'Enables intuitive structural editing for ClojureScript developers using the popular js-interop library, improving productivity when working with JavaScript interop code',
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
        title: 'Threading Macros Alias Resolution and Promesa Pair Defaults',
        description:
          'Enhanced threading macro detection to support namespace alias resolution, allowing pair forms and threading macros to work correctly when invoked via aliases (e.g., p/-> for promesa.core/->). Added default pair form support for Promesa library forms including promesa.core/plet, promesa.core/loop, promesa.core/doseq, and promesa.core/with-redefs. Added threading macro support for promesa.core/-> and promesa.core/->>.',
        impact:
          'Enables reliable structural editing for aliased threading macros and Promesa async workflows, improving developer experience for async Clojure code',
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
        title: 'Fix Forward Delete for Discard Comment Tokens',
        description:
          'Fixed forward delete operation to delete the entire #_ (discard comment) token in a single keypress when cursor is positioned at the start of the token. Previously, forward delete would only remove the # character, requiring two deletions to fully remove the #_ token.',
        impact:
          'Improves editing efficiency and consistency when working with discard comments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3043',
        date: '2026-02-11',
        tags: ['bugfix', 'structural-editing', 'discard-comments', 'delete'],
        tier: 'notable',
      },
      {
        title: 'Fix Backspace for Discard Comment Tokens',
        description:
          'Fixed backspace operation to delete the entire #_ (discard comment) token in a single keypress when cursor is positioned immediately after the token. Previously, backspace would jump over the token instead of deleting it, treating it like structural delimiters.',
        impact:
          'Eliminates unexpected jump-over behavior when deleting discard comments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3042',
        date: '2026-02-11',
        tags: ['bugfix', 'structural-editing', 'discard-comments', 'backspace'],
        tier: 'notable',
      },
      {
        title: 'Fix Jack-in Dependencies Not Finding Latest Versions',
        description:
          'Fixed jack-in dependency version resolution to always refresh from Clojars instead of returning early when dependencies were cached. Removed the early return when all dependencies were cached, ensuring users always see the latest available versions (e.g., nrepl 1.5.2 instead of stale 1.5.1).',
        impact:
          'Ensures developers always have access to latest library versions during REPL startup',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3039',
        date: '2026-02-11',
        tags: ['bugfix', 'jack-in', 'dependencies', 'clojars'],
        tier: 'notable',
      },
      {
        title: 'Fix Deletion After Ctrl+Backspace in Line Comments',
        description:
          'Fixed issue where pressing Ctrl+Backspace inside line comments would prevent subsequent deletions from working correctly. Modified the backspace handler to avoid processing Ctrl+Backspace within line comment contexts.',
        impact:
          'Restores normal deletion behavior after using Ctrl+Backspace in comments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3038',
        date: '2026-02-11',
        tags: ['bugfix', 'comments', 'keyboard-shortcuts', 'deletion'],
        tier: 'notable',
      },
      {
        title: 'Fix Text Garbling When Hitting Key Before Indentation',
        description:
          'Fixed a race condition where pressing keys before indentation was applied would cause text to be garbled and cursor position to jump. Introduced calculateIndentEdit() function that returns TextEdit objects instead of performing edits directly, reducing timing conflicts. Increased debounce delay from 250ms to 400ms to give users more time between typing and formatting. Refactored FormatOnTypeEditProvider to use the new indent calculation method while maintaining backward compatibility with the old indent engine.',
        impact:
          'Eliminates disruptive text garbling and cursor jumping during fast typing, significantly improving editor experience during indentation',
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
        title: 'User Customizable Pair Forms and Threading Macros',
        description:
          'Introduced comprehensive configuration system for custom pair forms and threading macros, now configurable via VS Code Settings menu. Users can define custom pair forms and threading macros through the VS Code UI settings panel, JSON settings, or config.edn file. Implemented createPareditConfig function that merges custom and default configurations, enabling complete paredit customization.',
        impact:
          'Provides users with powerful and accessible customization options for pair-aware editing operations through the familiar VS Code Settings UI, greatly enhancing flexibility and enabling library-specific workflows',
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
        title: 'Refactor Structural Prefix Deletion for Consistency',
        description:
          "Unified the handling of structural prefix deletion (for both ' and #) to be consistent between backward and forward deletion operations. Refactored backspace and deleteForward functions into smaller, more maintainable functions for better code clarity.",
        impact:
          'Eliminates inconsistencies in structural prefix deletion behavior, providing predictable and intuitive editing experience',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3022',
        date: '2026-02-04',
        tags: ['refactoring', 'paredit', 'structural-editing', 'consistency'],
        tier: 'minor',
      },
      {
        title: 'Fix Quote Prefix Deletion After Quoted Lists',
        description:
          "Fixed structural backspace and deleteForward operations to correctly handle deletion of quote prefixes positioned right after quoted forms. Issue manifested when attempting operations like '()|: now the quote can be deleted properly. Added comprehensive unit tests for quoted lists, nested quoted lists, and quoted vectors.",
        impact:
          'Improves structural editing experience by enabling proper quote prefix deletion in edge cases with quoted forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3023',
        date: '2026-02-04',
        tags: ['bugfix', 'paredit', 'structural-editing', 'quotes'],
        tier: 'minor',
      },
      {
        title: 'Fix Slurping with Ignored/Commented Expressions',
        description:
          'Fixed slurp forward and backward operations to properly handle s-expressions with #_ (ignore marker) comments. Modified forwardSexp and backwardSexp in token-cursor.ts to treat #_(form) as a unified s-expression unit rather than separate tokens, preventing errors during slurp operations.',
        impact:
          'Enables reliable slurping operations when working with commented-out code, improving workflow for refactoring and structural editing',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3024',
        date: '2026-02-04',
        tags: ['bugfix', 'paredit', 'slurp', 'ignore-comments'],
        tier: 'featured',
      },
      {
        title: 'Fix Slurp Backward with Ignored/Commented Expressions',
        description:
          "Fixed slurp backward operation to properly handle cursor positioning when encountering #_ (ignore marker) comments. After calling backwardSexp to find the previous form, the cursor is now correctly checked if it's preceded by an #_ ignore marker, enabling reliable backward slurping with commented code.",
        impact:
          'Ensures backward slurping works correctly with ignored expressions, completing the fix for structural editing with #_ comments',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3026',
        date: '2026-02-04',
        tags: ['bugfix', 'paredit', 'slurp', 'ignore-comments'],
        tier: 'minor',
      },
      {
        title: 'Fix Pair Detection in Regular Vectors Inside Let Body',
        description:
          'Resolved issue where regular vectors in let body contexts were incorrectly treated as pair forms during grow selection and drag sexp operations. Enhanced vector detection logic to distinguish between binding vectors and regular vectors by directly comparing opening positions, ensuring accurate pair form behavior.',
        impact:
          'Fixes grow selection and drag sexp operations for vectors within let bodies, eliminating incorrect pair form treatment',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3028',
        date: '2026-02-04',
        tags: ['bugfix', 'paredit', 'drag-sexp', 'vectors'],
        tier: 'notable',
      },
      {
        title: 'Add Pair Selection and Drag Support for Threaded cond->',
        description:
          'Enhanced pair selection and drag sexp operations to correctly recognize and handle test/expression pairs within cond-> and cond->> threading macros. Added comprehensive test coverage for nested threading macros (e.g., cond-> with assoc pairs) to ensure proper expansion behavior.',
        impact:
          'Enables intuitive pair selection and dragging for threaded conditional forms at multiple nesting levels, improving code manipulation workflows',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3019',
        date: '2026-02-02',
        tags: ['enhancement', 'paredit', 'threading', 'pair-forms'],
        tier: 'notable',
      },
      {
        title:
          'Improve backspace and deleteForward functions for reader macro hash deletion',
        description:
          'Enhanced the backspace and deleteForward functions to correctly handle deletion of reader macro hashes (#) when the cursor is positioned immediately after or before them. This prevents orphaned hashes and maintains code integrity during editing.',
        impact:
          'Improves editor behavior and user experience when deleting reader macros in Clojure code',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3002',
        date: '2026-01-30',
        tags: ['enhancement', 'editor', 'reader-macros'],
        tier: 'minor',
      },
      {
        title: 'Add Drag Sexp Tests for Form Pairs and Triples',
        description:
          'Comprehensive test coverage for drag sexp functionality across different form types including cond, case, condp, and :let bindings. Tests ensure proper movement of pairs and triples within conditional and binding forms.',
        impact:
          'Ensures reliability of drag sexp operations for complex form structures',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3004',
        date: '2026-01-30',
        tags: ['testing', 'paredit', 'drag-sexp'],
        tier: 'minor',
      },
      {
        title: 'Add Pair/Triple Selection and Dragging Support for condp',
        description:
          'Enhanced grow selection and drag sexp to recognize test/result pairs and test/:>>/function triples within condp expressions. Properly handles default values (unpaired elements at the end).',
        impact:
          'Improves code selection and manipulation experience for condp forms, enabling intuitive pair and triple selection and movement',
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
        title: 'Add Selection and Dragging Support for case Form Pairs',
        description:
          'Enhanced grow selection and drag sexp to handle value/result pairs in case forms, similar to existing support for cond and binding forms like let.',
        impact:
          'Expands selections correctly and enables proper pair movement when working with conditional expressions in case statements',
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
        title: 'Add Selection and Dragging Support for :let Binding Pairs',
        description:
          'Enhanced grow selection and drag sexp to recognize :let binding pairs within for loops, doseq, and other binding forms. Updated logic to detect :let vectors and expand through binding pairs before selecting the entire vector.',
        impact:
          'Improves code selection and manipulation experience for :let bindings, aligning behavior with standard let functionality',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/2989',
        date: '2026-01-30',
        tags: ['enhancement', 'paredit', 'selection', 'drag-sexp', 'bindings'],
        tier: 'notable',
      },
      {
        title: 'Add Selection and Dragging Support for cond Form Pairs',
        description:
          'Implemented pair selection and dragging functionality for cond forms, enabling users to select and move test/expression pairs within conditional forms. Introduced conditionalForms constant and dynamic offset calculation for maintainable architecture.',
        impact:
          'Accelerates conditional logic navigation and editing, maintaining consistency with existing pair-selection and drag-sexp features',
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
          'Add Selection and Dragging Support for cond-> and cond->> Form Pairs',
        description:
          'Extended pair selection and dragging functionality to cond-> and cond->> threading forms, allowing intelligent selection and movement of test/expr pairs in threaded conditionals.',
        impact:
          'Streamlines code refactoring workflows for threaded conditional forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/2996',
        date: '2026-01-30',
        tags: ['enhancement', 'paredit', 'selection', 'drag-sexp', 'threading'],
        tier: 'notable',
      },
      {
        title: 'Fix: Slurp Forward Empty Form',
        description:
          'Fixed Slurp Forward command adding an unwanted leading space when slurping into empty or whitespace-only forms. The fix detects when the target form contains no actual content (only whitespace between open and close brackets, or empty strings) and omits the leading space in that case.',
        impact:
          'Eliminates unwanted spaces in empty forms during slurp operations, improving structural editing precision',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3005',
        date: '2026-02-02',
        tags: ['bugfix', 'paredit', 'slurp', 'structural-editing'],
        tier: 'minor',
      },
      {
        title: 'Fix: Slurp Backward Empty Form',
        description:
          'Fixed Slurp Backward command adding unwanted trailing spaces when slurping into empty or whitespace-only forms. The fix detects when the target form contains no actual content and omits the trailing space in that case, bringing consistency with the forward slurp fix.',
        impact:
          'Ensures consistent slurp behavior for both forward and backward operations on empty forms',
        prLink: 'https://github.com/BetterThanTomorrow/calva/pull/3006',
        date: '2026-02-02',
        tags: ['bugfix', 'paredit', 'slurp', 'structural-editing'],
        tier: 'minor',
      },
      {
        title: 'Add Pair-Aware Support for assoc Form',
        description:
          'Added support for treating assoc form pairs in paredit operations (grow selection and drag sexp). The assoc form has the structure (assoc map key value key value ...) where key-value pairs start after the map argument (offset 2). This brings feature parity with other pair-aware forms like cond, case, and condp.',
        impact:
          'Enables intuitive key-value pair manipulation in assoc forms, improving code editing efficiency',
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
        title: 'Add Threading Macro Support for Pair Forms',
        description:
          'Enhanced pair-aware forms (flatPairForms) to work correctly inside -> threading macros. The fix reduces the offset by 1 when inside a threading context to maintain proper pair calculation without breaking existing functionality.',
        impact:
          'Enables correct pair selection and dragging for forms like assoc, cond, and case when used inside threading macros',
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
        title: 'Consolidate and Generalize Pair Form Handling in Paredit',
        description:
          'Unified the handling of pair forms (like let bindings, cond pairs, and keyword-based modifiers) within the Paredit logic. Introduced PairFormConfig supporting VectorBindingForm, KeywordPairForm, and FlatPairForm styles. Enhanced parent validation and generalized triple handling (like test :>> expression in condp). Replaced hardcoded bindingForms and conditionalForms arrays with defaultPairForms for improved extensibility.',
        impact:
          'Provides the internal infrastructure for making pair form handling fully configurable, enabling easier addition of similar patterns in the future and improving code maintainability through unified configuration-driven approach',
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
        title: 'Fix Cyclic Dependency Check for :as-alias',
        description:
          '`:as-alias` creates a namespace alias without loading the target namespace, so it cannot form a runtime dependency. The cyclic-dependencies linter was treating `:as-alias` requires as real edges, producing false cycle reports. This change excludes them from the dependency graph.',
        impact:
          'Eliminates false cyclic-dependency errors for code that uses :as-alias for type hints or spec aliases without requiring the namespace',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2294',
        date: '2026-05-27',
        tags: ['bugfix', 'linter', 'cyclic-dependencies', 'as-alias'],
        tier: 'notable',
      },
      {
        title: 'Fix Cyclic Dependencies Linter for comment Forms',
        description:
          '`(require ...)` calls inside `(comment ...)` forms are never evaluated, so they cannot create real namespace dependencies. The linter was walking those calls and adding edges to the dependency graph, causing false cycle reports. This change excludes usages that fall within a `comment` boundary.',
        impact:
          'Stops the cyclic-dependencies linter from firing on require calls used only for REPL convenience inside comment blocks',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2280',
        date: '2026-04-28',
        tags: ['bugfix', 'linter', 'cyclic-dependencies', 'comment-forms'],
        tier: 'notable',
      },
      {
        title:
          'Find Definition for Fully Qualified Vars Without Explicit Require',
        description:
          "Go-to-definition previously failed for fully qualified symbols like `clojure.string/join` when the namespace was not in the file's `:require` block. Added a resolver that looks up unknown namespace usages against the loaded analysis, enabling definition lookup for any qualified var reachable on the classpath.",
        impact:
          'Makes go-to-definition work for inlined qualified calls and potemkin-imported vars that have no corresponding require in the current file',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2278',
        date: '2026-04-27',
        tags: ['bugfix', 'find-definition', 'navigation', 'namespaces'],
        tier: 'notable',
      },
      {
        title: 'Navigate to Existing deftest Instead of Duplicating',
        description:
          'Added a `deftest-loc-with-name` helper that locates the first top-level `(deftest <name> ...)` form in the target test file. The "Create test" code action now navigates to an existing deftest with the matching name instead of inserting a duplicate.',
        impact:
          'Prevents accidental duplicate test definitions when triggering "Create test" on a function that already has a corresponding deftest',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2275',
        date: '2026-04-26',
        tags: ['bugfix', 'code-actions', 'testing', 'refactoring'],
        tier: 'notable',
      },
      {
        title: 'Preserve Existing Formatting in add-missing-libspec',
        description:
          'Detect when the first child of `:require`/`:import` sits on the same line as the keyword and preserve that style during `add-missing-libspec` so auto-clean no longer re-flows the entire ns block. Adjusted the settings update logic for `ns-inner-blocks-indentation` and `keep-require-at-start` to honor user formatting choices.',
        impact:
          'Stops add-missing-libspec from rewriting unrelated namespace formatting, eliminating noisy diffs in PRs',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2262',
        date: '2026-04-24',
        tags: ['bugfix', 'refactoring', 'namespaces', 'formatting'],
        tier: 'notable',
      },
      {
        title: 'Fix Require Suggestions Crossing Language Boundaries',
        description:
          'Added a language filter to require suggestions so a `.clj` file no longer offers refers defined only in `.cljs` files (and vice versa). `.cljc` files continue to see refers from both. Includes test coverage for each language combination.',
        impact:
          'Eliminates invalid require/refer suggestions that would not resolve at runtime in the target dialect',
        prLink: 'https://github.com/clojure-lsp/clojure-lsp/pull/2272',
        date: '2026-04-22',
        tags: ['bugfix', 'completions', 'clojurescript', 'cljc'],
        tier: 'notable',
      },
      {
        title: 'Bump clj-kondo to 2026.04.15',
        description:
          'Updated the bundled clj-kondo dependency to 2026.04.15 to pull in upstream linter improvements and bug fixes.',
        impact:
          'Keeps clojure-lsp users on the latest clj-kondo analysis without manual version pinning',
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
    logo: kitLogo,
    technology: ['Clojure', 'ClojureScript', 'Web Framework', 'Reagent'],
    stats: {
      category: 'Web Framework',
    },
    contributions: [
      {
        title: 'Static Resource Revalidation and Immutable Caching',
        description:
          'Added cache-control middleware to the application template: static responses with Last-Modified are revalidated with `no-cache`, while filenames containing a 32-character content hash receive a one-year immutable cache policy. Preserves explicit Cache-Control headers and includes regression tests for revalidation, immutable caching, and fingerprint detection.',
        impact:
          'Prevents browsers from serving stale static files after deployment while allowing fingerprinted assets to stay cached without repeated requests',
        prLink: 'https://github.com/kit-clj/kit/pull/194',
        date: '2026-11-06',
        tags: ['bugfix', 'caching', 'middleware', 'static-assets', 'testing'],
        tier: 'notable',
      },
      {
        title: 'Content-Hashed ClojureScript Modules',
        description:
          'Enabled content-hashed module filenames for production ClojureScript builds and added an `app-script` Selmer tag that resolves the app bundle from the shadow-cljs build manifest. The generated namespace is loaded at startup, and development keeps the stable `/js/app.js` path.',
        impact:
          'Gives each production bundle a content-specific URL so deployments load the matching JavaScript and can use immutable asset caching',
        prLink: 'https://github.com/kit-clj/modules/pull/48',
        date: '2026-11-06',
        tags: ['clojurescript', 'shadow-cljs', 'caching', 'selmer', 'modules'],
        tier: 'notable',
      },
      {
        title: 'Separate ClojureScript Development and Production Builds',
        description:
          'Split shadow-cljs configuration into development and production builds, directing watch output to `resources/public/js` and release output to `target/classes/cljsbuild/public/js`. Updated the release task to build `app-prod`, remove stale packaged JavaScript, and copy compiled assets into the public classpath directory. Changes span the modules registry (kit-clj/modules#46) and framework templates and generator fixtures (kit-clj/kit#178).',
        impact:
          'Keeps development artifacts out of version control and packages the production JavaScript in the application build',
        prLink: 'https://github.com/kit-clj/modules/pull/46',
        date: '2026-04-28',
        tags: ['bugfix', 'clojurescript', 'shadow-cljs', 'build', 'modules'],
        tier: 'notable',
      },
      {
        title: 'Fix Ring Response Helper in Generated Handlers',
        description:
          'Replaced calls to the nonexistent `ring.util.http-response/content-type` with `ring.util.response/content-type` in the generated handler template for 404, 405, and 406 responses.',
        impact:
          'Fixes an unresolved response helper that prevented generated handlers from compiling',
        prLink: 'https://github.com/kit-clj/kit/pull/179',
        date: '2026-04-28',
        tags: ['bugfix', 'ring', 'templates'],
        tier: 'minor',
      },
      {
        title: 'Reagent Module with React 19 Support',
        description:
          'Added a new `:kit/reagent` module to the Kit modules registry that scaffolds Reagent UIs against React 19 via `reagent.dom.client`. Spans three repos: the modules registry (kit-clj/modules#45) adds the module configuration and README entry; the Kit framework (kit-clj/kit#177) bumps React to 19 and Reagent to 2.0.1; and the documentation site (kit-clj/kit-clj.github.io#76) updates the modules page and ClojureScript guide to use the new client-rendering API and notes the legacy `reagent.dom/render` API.',
        impact:
          "Brings Kit's ClojureScript story onto the modern React 19 / Reagent 2 stack with first-class scaffolding via the modules system",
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
        title: 'Update reitit and ring-core Dependencies',
        description:
          'Bumped `reitit` and `ring-core` to current versions in the Kit framework deps.',
        impact:
          'Keeps Kit projects on supported releases of core HTTP libraries',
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
    logo: logseqLogo,
    technology: ['ClojureScript', 'React', 'Electron', 'Knowledge Management'],
    stats: {
      category: 'Productivity',
    },
    contributions: [
      {
        title: 'Autopair Parenthesis Behavior Improvements',
        description:
          'Enhanced autopairing logic for parentheses to only trigger in appropriate contexts (e.g., when preceded by whitespace), preventing unwanted insertions in URLs and other patterns.',
        impact:
          'Significantly improved editor UX by eliminating disruptive autocomplete behavior',
        prLink: 'https://github.com/logseq/logseq/pull/7379',
        date: '2022-11-22',
        tags: ['editor', 'UX', 'input-handling'],
        tier: 'notable',
      },
      {
        title: 'Fix Task List Checkbox Toggle Behavior',
        description:
          'Resolved edge cases in task list checkbox toggling to preserve expected casing and behavior. Implemented safer replace semantics for consistent checkbox state transitions.',
        impact:
          'Ensures reliable task management functionality, critical for productivity workflows',
        prLink: 'https://github.com/logseq/logseq/pull/11079',
        date: '2024-03-06',
        tags: ['bugfix', 'tasks', 'editor'],
        tier: 'notable',
      },
      {
        title: 'Fix Image Navigation Order in Maximize Mode',
        description:
          'Corrected image navigation logic in maximize (lightbox) mode to maintain proper order when switching between images. Fixed inconsistent index calculations causing confusing navigation.',
        impact:
          'Enhanced image viewing experience for users working with visual content',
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
        title: 'Keep Cancelled Initial Queries Retryable',
        description:
          'Updated query cancellation to mark an in-flight initial request as stale, allowing a later `ensure-query` to retry it while safely dropping the cancelled response. Added regression coverage for retrying and stale-response protection.',
        impact:
          'Prevents a cancelled first request from leaving the cache permanently unusable and protects fresh data from late responses',
        prLink: 'https://github.com/shipclojure/re-frame-query/pull/5',
        date: '2026-08-20',
        tags: ['bugfix', 'query-cancellation', 'cache-retry', 'testing'],
        tier: 'featured',
      },
      {
        title: 'Restore Never-Fetched Queries to Idle After Cancellation',
        description:
          'Added cancellation status handling so a query that never received a successful response returns to `:idle` instead of remaining stuck at `:loading`. Queries with a previous success or error retain their finished status.',
        impact:
          'Keeps query state accurate after cancellation and gives consumers a reliable status for retryable initial loads',
        prLink: 'https://github.com/shipclojure/re-frame-query/pull/5',
        date: '2026-08-20',
        tags: ['bugfix', 'query-cancellation', 'query-status', 'testing'],
        tier: 'notable',
      },
      {
        title: 'Add Request Attempt IDs and Query Cancellation',
        description:
          'Co-authored the request-attempt identity system that associates every query attempt with a `:request-id`, preventing older in-flight responses from overwriting newer data. Added `cancel-query` support using the same supersession mechanism, with request metadata and regression coverage for regular and infinite queries.',
        impact:
          'Protects cached data from stale response races and gives applications an explicit way to abandon in-flight queries safely',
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
          'Stubbed the base module for string requires that reach a JS module member with the `module$default` form, so a ClojureScript library that wraps npm packages no longer fails analysis. Added a fixture and a regression test. Resolves #135.',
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
