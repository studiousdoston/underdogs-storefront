// After a form could not be sent: the first wrong field, else the send button
export function focusFirstError(form: HTMLFormElement | null) {
  const target =
    form?.querySelector<HTMLElement>('[aria-invalid="true"]') ??
    form?.querySelector<HTMLElement>('button[type="submit"]');
  target?.focus();
}
