import { Fragment, type ReactNode } from "react";

/**
 * Shows a text with marked parts, so that a sentence with a link in it stays
 * one text for the translator: "Read <a>the proof</a>." with tags={{ a: ... }}.
 */
export function Rich({
  text,
  tags,
}: {
  text: string;
  tags: Record<string, (part: string) => ReactNode>;
}) {
  const parts = text.split(/<(\w+)>(.*?)<\/\1>/g);
  return parts.map((part, i) => {
    if (i % 3 === 1) return null;
    if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
    const tag = tags[parts[i - 1]];
    return <Fragment key={i}>{tag ? tag(part) : part}</Fragment>;
  });
}
