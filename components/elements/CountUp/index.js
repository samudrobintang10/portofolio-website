import { useEffect, useState } from "react";
import useInView, { prefersReducedMotion } from "../../../hooks/useInView";

// Animates the numeric part of strings like "4+", "3.65", "#3", "1,700+".
export default function CountUp({ value, duration = 1600 }) {
  const match = value.match(/^([^0-9]*)([\d,]*\.?\d+)(.*)$/);
  const prefix = match ? match[1] : "";
  const numStr = match ? match[2] : "";
  const suffix = match ? match[3] : "";
  const target = match ? parseFloat(numStr.replace(/,/g, "")) : 0;
  const decimals = (numStr.split(".")[1] || "").length;

  const [ref, inView] = useInView({ threshold: 0.5 });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!match || !inView) return undefined;
    if (prefersReducedMotion()) {
      setCurrent(target);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(target * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, duration]);

  if (!match) return <span>{value}</span>;

  const formatted = current.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} aria-label={value}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
