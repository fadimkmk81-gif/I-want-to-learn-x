import React from 'react';

interface AdaptiveTextProps {
  text: string;
  bionic: boolean;
  dyslexiaSpacing: boolean;
  className?: string;
}

export const AdaptiveText: React.FC<AdaptiveTextProps> = ({
  text,
  bionic,
  dyslexiaSpacing,
  className = '',
}) => {
  const spacingClass = dyslexiaSpacing ? 'dyslexia-prose' : '';

  if (!bionic) {
    return <span className={`${spacingClass} ${className}`}>{text}</span>;
  }

  const tokens = text.split(/(\s+)/);

  return (
    <span className={`${spacingClass} ${className}`}>
      {tokens.map((token, idx) => {
        if (!token || /^\s+$/.test(token)) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }
        const chars = Array.from(token);
        if (chars.length <= 2) {
          return (
            <strong key={idx} className="font-semibold text-[var(--text-primary)]">
              {token}
            </strong>
          );
        }
        const anchorLen = Math.max(1, Math.ceil(chars.length * 0.4));
        const head = chars.slice(0, anchorLen).join('');
        const tail = chars.slice(anchorLen).join('');
        return (
          <span key={idx}>
            <strong className="font-bold text-[var(--text-primary)]">{head}</strong>
            <span className="opacity-90">{tail}</span>
          </span>
        );
      })}
    </span>
  );
};
