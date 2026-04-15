"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

export default function ClientBody({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  // Remove any extension-added classes during hydration
  useEffect(() => {
    // This runs only on the client after hydration
    document.body.className = `antialiased ${className || ''}`;
  }, [className]);

  useEffect(() => {
    const canManageScroll = typeof window !== "undefined" && "scrollRestoration" in window.history;
    const previousScrollRestoration = canManageScroll
      ? window.history.scrollRestoration
      : undefined;

    if (canManageScroll) {
      window.history.scrollRestoration = "manual";
    }

    const resetScroll = () => {
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
    };

    const frame = window.requestAnimationFrame(() => {
      resetScroll();
      window.requestAnimationFrame(resetScroll);
    });

    window.addEventListener("pageshow", resetScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", resetScroll);

      if (canManageScroll && previousScrollRestoration) {
        window.history.scrollRestoration = previousScrollRestoration;
      }
    };
  }, []);

  return (
    <body suppressHydrationWarning className={`antialiased ${className || ''}`}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </body>
  );
}
