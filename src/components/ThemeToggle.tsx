"use client";

// Both icons are always in the DOM; CSS shows/hides based on .dark on <html>.
// This avoids any React hydration mismatch between SSR (always light) and client.
export function ThemeToggle({ label }: { label: string }) {
  const toggle = () => {
    const isDark = !document.documentElement.classList.contains("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {}
    // The script in <head> sets the colours, see src/lib/boot.ts.
    window.dispatchEvent(new CustomEvent("themechange", { detail: isDark }));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="cursor-pointer bg-transparent border-none size-11 -mr-3 shrink-0 transition-all text-olive-600 hover:text-olive-800 dark:text-olive-400 dark:hover:text-olive-100 flex items-center justify-center"
    >
      {/* Moon — visible in light mode */}
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className="size-5 dark:hidden"
        aria-hidden="true"
      >
        <path d="M6 2a6 6 0 0 0 0 12 6 6 0 0 0 4.33-1.86A4.5 4.5 0 0 1 6 7.5 4.5 4.5 0 0 1 9.67 3.1 6 6 0 0 0 6 2Z" />
      </svg>

      {/* Sun — visible in dark mode */}
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className="size-5 hidden dark:block"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="3" />
        <path
          d="M8 1v2M8 13v2M1 8h2m10 0h2M3.22 3.22l1.42 1.42m6.72 6.72 1.42 1.42M3.22 12.78l1.42-1.42m6.72-6.72 1.42-1.42"
          strokeWidth="1.5"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
