export type StatusTone = 'info' | 'loading' | 'success';

export type FieldElement =
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export interface StatusOptions {
  tone?: StatusTone;
  srOnly?: boolean;
}

export interface FormStatusController {
  readonly politeElement: HTMLElement | null;
  readonly alertElement: HTMLElement | null;
  setStatus(message: string, options?: StatusOptions): void;
  setError(
    message: string,
    invalidFields?: FieldElement | FieldElement[] | null,
  ): void;
  clearFieldError(field: FieldElement): void;
  clearErrors(): void;
  clear(): void;
}

const DESCRIBEDBY_ATTR = 'aria-describedby';
const INVALID_ATTR = 'aria-invalid';

function addDescribedBy(field: FieldElement, id: string): void {
  if (!id) return;
  const current = field.getAttribute(DESCRIBEDBY_ATTR)?.trim() ?? '';
  const tokens = current ? current.split(/\s+/) : [];
  if (!tokens.includes(id)) {
    tokens.push(id);
    field.setAttribute(DESCRIBEDBY_ATTR, tokens.join(' '));
  }
}

function removeDescribedBy(field: FieldElement, id: string): void {
  if (!id) return;
  const current = field.getAttribute(DESCRIBEDBY_ATTR)?.trim() ?? '';
  if (!current) return;
  const remaining = current.split(/\s+/).filter((token) => token !== id);
  if (remaining.length > 0) {
    field.setAttribute(DESCRIBEDBY_ATTR, remaining.join(' '));
  } else {
    field.removeAttribute(DESCRIBEDBY_ATTR);
  }
}

function normalizeFields(
  fields?: FieldElement | FieldElement[] | null,
): FieldElement[] {
  if (!fields) return [];
  return Array.isArray(fields) ? fields : [fields];
}

function resetRegion(region: HTMLElement | null): void {
  if (!region) return;
  region.textContent = '';
  region.removeAttribute('data-tone');
  region.classList.remove('visually-hidden');
}

export function createFormStatus(
  container: HTMLElement | null,
): FormStatusController {
  const polite = container?.querySelector<HTMLElement>('[data-status]') ?? null;
  const alert = container?.querySelector<HTMLElement>('[data-alert]') ?? null;
  const trackedInvalid = new Set<FieldElement>();
  let pendingFrame: number | null = null;

  const cancelPending = () => {
    if (pendingFrame !== null) {
      cancelAnimationFrame(pendingFrame);
      pendingFrame = null;
    }
  };

  const clearFieldError = (field: FieldElement) => {
    field.removeAttribute(INVALID_ATTR);
    if (alert?.id) {
      removeDescribedBy(field, alert.id);
    }
    trackedInvalid.delete(field);
  };

  const clearAllFieldErrors = () => {
    for (const field of trackedInvalid) {
      field.removeAttribute(INVALID_ATTR);
      if (alert?.id) {
        removeDescribedBy(field, alert.id);
      }
    }
    trackedInvalid.clear();
  };

  const setStatus = (message: string, options: StatusOptions = {}) => {
    cancelPending();
    clearAllFieldErrors();
    resetRegion(alert);

    if (!polite) return;

    const trimmed = message.trim();
    resetRegion(polite);
    if (!trimmed) return;

    const { tone = 'info', srOnly = false } = options;

    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = null;
      polite.dataset.tone = tone;
      polite.classList.toggle('visually-hidden', srOnly);
      polite.textContent = trimmed;
    });
  };

  const setError = (
    message: string,
    invalidFields?: FieldElement | FieldElement[] | null,
  ) => {
    cancelPending();
    resetRegion(polite);
    clearAllFieldErrors();

    const fields = normalizeFields(invalidFields);
    for (const field of fields) {
      field.setAttribute(INVALID_ATTR, 'true');
      if (alert?.id) {
        addDescribedBy(field, alert.id);
      }
      trackedInvalid.add(field);
    }

    if (!alert) return;

    const trimmed = message.trim();
    resetRegion(alert);
    if (!trimmed) return;

    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = null;
      alert.dataset.tone = 'error';
      alert.textContent = trimmed;
    });
  };

  const clearErrors = () => {
    cancelPending();
    clearAllFieldErrors();
    resetRegion(alert);
  };

  const clear = () => {
    cancelPending();
    clearAllFieldErrors();
    resetRegion(polite);
    resetRegion(alert);
  };

  return {
    politeElement: polite,
    alertElement: alert,
    setStatus,
    setError,
    clearFieldError,
    clearErrors,
    clear,
  };
}
