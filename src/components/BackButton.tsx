"use client";

import { goBack } from "@/lib/back";

// A link to the parent page, so it also works before the script has loaded.
export function BackButton({ parent, label }: { parent: string; label: string }) {
  return (
    <a
      href={parent}
      aria-label={label}
      title={label}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        goBack(parent);
      }}
      className="-ml-3 flex size-11 shrink-0 items-center justify-center rounded-full text-olive-800 dark:text-olive-100 hover:bg-olive-200 dark:hover:bg-olive-800 transition-colors"
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" />
      </svg>
    </a>
  );
}
