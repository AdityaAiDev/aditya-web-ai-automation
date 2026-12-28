import { PointerEvent, ReactNode, useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  radius?: number;
  as?: 'div' | 'article';
}

export function SpotlightCard({
  children,
  className = '',
  innerClassName = '',
  radius = 480,
  as = 'div',
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--spotlight-x', `${x}px`);
    el.style.setProperty('--spotlight-y', `${y}px`);
    el.style.setProperty('--spotlight-radius', `${radius}px`);
  };

  const Component = as;

  return (
    <Component
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className={`group/spotlight spotlight-card relative overflow-hidden ${className}`}
    >
      {/* Background radial blue/cyan spotlight following cursor */}
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 ease-out group-hover/spotlight:opacity-100"
      />
      {/* Subtle rim sheen catching the cursor along the border */}
      <div
        aria-hidden="true"
        className="spotlight-ring pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 ease-out group-hover/spotlight:opacity-100"
      />
      {/* Card content cleanly above the spotlight glow */}
      <div className={`relative z-10 ${innerClassName}`}>{children}</div>
    </Component>
  );
}
