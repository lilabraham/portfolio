import type { KeyboardEvent } from "react";

// Keep Tab cycling through the dialog even in browsers that include the address bar.
export function trapTab(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const items = event.currentTarget.querySelectorAll<HTMLElement>("input, button, a[href]");
  const first = items[0];
  const last = items[items.length - 1];
  const edge = event.shiftKey ? first : last;
  if (event.target === edge) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}
