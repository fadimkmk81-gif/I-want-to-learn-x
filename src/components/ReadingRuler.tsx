import React, { useEffect, useState } from 'react';

interface ReadingRulerProps {
  enabled: boolean;
}

export const ReadingRuler: React.FC<ReadingRulerProps> = ({ enabled }) => {
  const [yPos, setYPos] = useState<number>(280);

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (e: MouseEvent) => {
      setYPos(e.clientY);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        setYPos((prev) => Math.min(window.innerHeight - 40, prev + 28));
      } else if (e.key === 'ArrowUp') {
        setYPos((prev) => Math.max(80, prev - 28));
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 z-30 h-11 border-y border-amber-500/40 bg-amber-200/20 backdrop-brightness-105 transition-transform duration-75"
      style={{ top: `${Math.max(64, yPos - 22)}px` }}
    />
  );
};
