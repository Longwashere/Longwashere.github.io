import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
  forceLight?: boolean;
}

/**
 * Renders simple inline markdown ([label](url), **bold**, *italic*, `code`) safely as React elements.
 */
export const RichText: React.FC<RichTextProps> = ({ text, className, forceLight = false }) => {
  const tokens = text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        const linkMatch = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          const cleanLabel = label.replace(/^\*|\*$/g, '');
          const isItalic = label.startsWith('*') && label.endsWith('*');
          return (
            <a
              key={idx}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={
                forceLight
                  ? 'underline decoration-zinc-400 underline-offset-2 hover:text-zinc-950'
                  : 'underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 dark:decoration-stone-600 dark:hover:text-stone-100'
              }
            >
              {isItalic ? <em>{cleanLabel}</em> : cleanLabel}
            </a>
          );
        }
        if (token.startsWith('**') && token.endsWith('**')) {
          return (
            <strong
              key={idx}
              className={
                forceLight
                  ? 'font-semibold text-stone-950'
                  : 'font-medium text-stone-900 dark:text-stone-100'
              }
            >
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith('*') && token.endsWith('*')) {
          return (
            <em key={idx} className="italic">
              {token.slice(1, -1)}
            </em>
          );
        }
        if (token.startsWith('`') && token.endsWith('`')) {
          return (
            <code
              key={idx}
              className={
                forceLight
                  ? 'rounded bg-zinc-100 px-1 py-0.5 font-mono text-[0.85em] text-zinc-800'
                  : 'rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.85em] text-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-200'
              }
            >
              {token.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
};
