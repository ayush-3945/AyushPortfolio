import React from 'react';

/**
 * Renders plain description text with inline live-demo links for matching labels.
 */
export function renderTextWithLinks(text, links) {
  if (!links?.length) return text;
  const escaped = links.map((l) => l.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');
  const linkMap = new Map(links.map((l) => [l.label, l.url]));

  return text.split(pattern).map((part, idx) => {
    const url = linkMap.get(part);
    return url ? (
      <a
        key={idx}
        href={url}
        target="_blank"
        rel="noreferrer"
        className="text-[#FFC15E] underline hover:text-amber-300 transition-colors"
      >
        {part}
      </a>
    ) : (
      part
    );
  });
}
