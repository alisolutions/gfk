"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label: string;
}

export function AnimatedCounter({ target, suffix = "", label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(target);
    }
  }, [isInView, motionValue, target]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        const valueSpan = ref.current.querySelector(".counter-val");
        if (valueSpan) {
          valueSpan.textContent = Intl.NumberFormat("en-US").format(Math.floor(latest));
        }
      }
    });
  }, [springValue]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center text-center">
      <div className="font-display text-5xl text-gold mb-2">
        <span className="counter-val">0</span>
        {suffix}
      </div>
      <span className="font-mono uppercase text-xs text-slate tracking-widest">{label}</span>
    </div>
  );
}
