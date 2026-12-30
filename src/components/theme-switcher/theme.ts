type Theme = string | null;

function isAbortedViewTransitionError(error: unknown) {
  return (
    error instanceof DOMException &&
    error.name === 'InvalidStateError' &&
    error.message.includes('Transition was aborted')
  );
}

export function getStoredTheme() {
  let localStorageTheme: string | null = null;
  try {
    localStorageTheme = localStorage.getItem('theme');
  } catch {
    // Fall back to OS preference / light when storage is unavailable.
  }
  // Whitewash (light) is the default ground. Honour a stored choice,
  // then a dark OS preference.
  return (
    localStorageTheme ??
    (window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light')
  );
}

function syncThemeCheckboxes(theme: string) {
  const isDark = theme === 'dark';
  document
    .querySelectorAll<HTMLInputElement>('.theme-toggle input[type="checkbox"]')
    .forEach((checkbox) => {
      checkbox.checked = isDark;
    });
}

export function setTheme(
  theme: Theme = null,
  options: { transition?: boolean } = { transition: true },
) {
  const applyTheme = () => {
    if (theme) {
      try {
        localStorage.setItem('theme', theme);
      } catch {
        // Ignore storage errors in restricted environments.
      }
    }
    const doc = document.firstElementChild;
    const nextTheme = theme ?? getStoredTheme();
    if (nextTheme && doc) {
      doc.setAttribute('data-theme', nextTheme);
    }
    if (nextTheme) {
      syncThemeCheckboxes(nextTheme);
    }
  };

  if (
    !document.startViewTransition ||
    options.transition === false ||
    document.visibilityState !== 'visible'
  ) {
    applyTheme();
  } else {
    try {
      const transition = document.startViewTransition(applyTheme);

      transition.ready.catch((error: unknown) => {
        if (!isAbortedViewTransitionError(error)) {
          throw error;
        }
      });
    } catch (error) {
      if (isAbortedViewTransitionError(error)) {
        applyTheme();
      } else {
        throw error;
      }
    }
  }
}
