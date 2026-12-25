"use client";

import { useEffect } from "react";

const reload = () => window.location.reload();

/** Loads the page again: on a click, or by itself when the connection is back. */
export function RetryButton({ label }: { label: string }) {
  useEffect(() => {
    window.addEventListener("online", reload);
    return () => window.removeEventListener("online", reload);
  }, []);

  return (
    <button
      type="button"
      onClick={reload}
      className="h-11 cursor-pointer rounded-xl bg-olive-800 px-5 text-sm font-semibold text-olive-100 dark:bg-olive-100 dark:text-olive-900 hover:opacity-80 transition-opacity"
    >
      {label}
    </button>
  );
}
