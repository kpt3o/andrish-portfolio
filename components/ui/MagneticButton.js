"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const MotionA = motion.a;
const MotionButton = motion.button;

/**
 * CTA angular con micro-seguimiento magnético al cursor.
 */
export default function MagneticButton({
  children,
  className = "",
  href,
  strength = 0.25,
  ...rest
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * strength,
      y: (e.clientY - rect.top - rect.height / 2) * strength,
    });
  }

  function handleLeave() {
    setPos({ x: 0, y: 0 });
  }

  const hasExplicitTextColor =
    /(?:^|\s)text-(?:\[|editorial|paper|mustard|crimson|vermilion|muted|ink|base|white|black|current|transparent)(?:\s|$)/.test(
      className
    );
  const defaultTextColor = hasExplicitTextColor ? "" : "text-[#F2EFE9]";

  const shared = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    animate: { x: pos.x, y: pos.y },
    whileTap: { scale: 0.97 },
    transition: { type: "spring", stiffness: 220, damping: 18, mass: 0.3 },
    className: `rounded-none ${defaultTextColor} ${className}`.trim(),
    ...rest,
  };

  if (href) {
    return (
      <MotionA href={href} {...shared}>
        {children}
      </MotionA>
    );
  }

  return (
    <MotionButton type="button" {...shared}>
      {children}
    </MotionButton>
  );
}
