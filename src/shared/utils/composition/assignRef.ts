import React from "react";

export function assignRef<T extends HTMLElement | null>(ref: React.Ref<T> | undefined, value: T) {
  if (!ref) return;
  if (typeof ref === "function") {
    try { ref(value); } catch { /* ignore */ }
  } else {
    try { (ref as React.MutableRefObject<T | null>).current = value; } catch { /* ignore */ }
  }
}