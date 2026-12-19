import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgress({ containerRef, className = '' }) {
  const { scrollYProgress } = useScroll(
    containerRef ? { container: containerRef } : undefined
  );
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      className={`h-1 origin-left w-full ${className}`}
      style={{ scaleX }}
    />
  );
}