"use client";

import Lenis from "lenis";
import type { ReactNode } from "react";
import { useEffect } from "react";

import "lenis/dist/lenis.css";

type LenisProviderProps = {
  children: ReactNode;
};

const LenisProvider = ({ children }: LenisProviderProps) => {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.08,
      smoothWheel: true,
      orientation: "vertical",
      gestureOrientation: "vertical",
      syncTouch: false,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });

    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
};

export default LenisProvider;
