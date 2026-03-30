"use client";

import { useEffect, useState } from "react";

type Props = {
  tooltip: any;
};

export default function FloatingTooltip({ tooltip }: Props) {
  const [visibleTooltip, setVisibleTooltip] = useState(tooltip);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (tooltip) {
      setVisibleTooltip(tooltip);
      setIsVisible(true);
    } else {
      setIsVisible(false);
      const timeout = setTimeout(() => {
        setVisibleTooltip(null);
      }, 250); // smoother exit
      return () => clearTimeout(timeout);
    }
  }, [tooltip]);

  if (!visibleTooltip) return null;

  const tooltipStyle: React.CSSProperties = {
    position: "fixed",
    bottom: "20px", // 👈 anchored to bottom (no jump)
    left: "50%",
    transform: isVisible
      ? "translateX(-50%) translateY(0px)"
      : "translateX(-50%) translateY(10px)",
    transition: "opacity 0.25s ease, transform 0.25s ease",
    opacity: isVisible ? 1 : 0,
    pointerEvents: "none",
  };

  return (
    <div
      className="z-50 max-w-md px-4 py-2 rounded-xl bg-neutral-900 text-white shadow-lg border border-neutral-700"
      style={tooltipStyle}
    >
      <div className="font-semibold">{visibleTooltip.word}</div>
      <div className="text-xs opacity-70">{visibleTooltip.info}</div>
      <div className="text-sm mt-1">{visibleTooltip.meaning}</div>
    </div>
  );
}