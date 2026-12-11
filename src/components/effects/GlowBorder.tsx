
"use client";

import { useRef, type ReactNode } from "react";

interface GlowBorderProps {
  children: ReactNode;
  className?: string;
}

export default function GlowBorder({
  children,
  className = "",
}: GlowBorderProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    ref.current?.style.setProperty(
      "--x",
      `${e.clientX - rect.left}px`
    );

    ref.current?.style.setProperty(
      "--y",
      `${e.clientY - rect.top}px`
    );
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`glow-border ${className}`}
    >
      {children}
    </div>
  );
}
