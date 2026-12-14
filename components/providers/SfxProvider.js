"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { MotionConfig } from "framer-motion";
import { sfx } from "@/lib/sfx";

const SfxContext = createContext({
  enabled: false,
  toggle: () => {},
  playClick: () => {},
  playTick: () => {},
  playConfirm: () => {},
});

export function SfxProvider({ children }) {
  // Apagado por defecto según especificación.
  const [enabled, setEnabled] = useState(false);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      sfx.setEnabled(next);
      return next;
    });
  }, []);

  const playClick = useCallback(() => sfx.playClick(), []);
  const playTick = useCallback(() => sfx.playTick(), []);
  const playConfirm = useCallback(() => sfx.playConfirm(), []);

  return (
    <MotionConfig reducedMotion="user">
      <SfxContext.Provider value={{ enabled, toggle, playClick, playTick, playConfirm }}>
        {children}
      </SfxContext.Provider>
    </MotionConfig>
  );
}

export function useSfx() {
  return useContext(SfxContext);
}
