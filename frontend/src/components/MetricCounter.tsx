import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

interface MetricCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  decimals?: number;
}

export default function MetricCounter({ value, suffix = '', duration = 1.5, decimals = 0 }: MetricCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      // Ease out quad
      const eased = progress * (2 - progress);
      const current = eased * value;
      setCount(current);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}
