"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useMemo, useState } from "react";

function LenisRuntimeTuning() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;
    let cancelled = false;
    const resize = () => {
      if (!cancelled) lenis.resize();
    };
    // Defer past the App Router navigation commit. Running resize in the same
    // turn as a route change can trigger "Router action dispatched before initialization".
    const timeoutId = window.setTimeout(() => {
      window.requestAnimationFrame(resize);
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [pathname, lenis]);

  useEffect(() => {
    if (!lenis) return;

    const onVisibilityChange = () => {
      if (document.hidden) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    onVisibilityChange();

    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [lenis]);

  useEffect(() => {
    const onResizeWithRaf = () => {
      if (!lenis) return;

      window.requestAnimationFrame(() => lenis.resize());
    };

    window.addEventListener("resize", onResizeWithRaf, { passive: true });
    const media = window.matchMedia("(orientation: portrait)");
    media.addEventListener("change", onResizeWithRaf);

    return () => {
      window.removeEventListener("resize", onResizeWithRaf);
      media.removeEventListener("change", onResizeWithRaf);
    };
  }, [lenis]);

  return null;
}

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  const options = useMemo(
    () =>
      ({
        autoRaf: true,
        lerp: 0.082,
        wheelMultiplier: 0.94,
        touchMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        // Must stay false with App Router: true hooks link clicks and races soft navigation.
        anchors: false,
        autoResize: true,
      }) as const,
    [],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const on = !mq.matches;
      window.requestAnimationFrame(() => setEnabled(on));
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  if (!enabled) {
    return children;
  }

  return (
    <ReactLenis root options={options}>
      <LenisRuntimeTuning />
      {children}
    </ReactLenis>
  );
}
