import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktopPointer, setIsDesktopPointer] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches;
  });

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth, responsive cursor spring
  const springX = useSpring(mouseX, { stiffness: 520, damping: 32 });
  const springY = useSpring(mouseY, { stiffness: 520, damping: 32 });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mediaQuery = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
    const updateMatch = (e) => setIsDesktopPointer(e.matches);

    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer) return;

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      if (
        target.closest('a, button, input, textarea, select, [role="button"], [role="option"], .cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isDesktopPointer, mouseX, mouseY, isVisible]);

  if (!isDesktopPointer || !isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block" aria-hidden="true">
      {/* Subtle outer ring + #1EFFA2 signature cursor dot (no glow or trail) */}
      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          scale: isHovering ? 1.35 : 1,
        }}
        transition={{ duration: 0.15 }}
        className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border flex items-center justify-center transition-colors duration-150 ${
          isHovering ? 'border-signature bg-signature/10' : 'border-signature/55 bg-transparent'
        }`}
      >
        <div
          className={`rounded-full bg-signature transition-all duration-150 ${
            isHovering ? 'w-1 h-1' : 'w-1.5 h-1.5'
          }`}
          style={{ backgroundColor: 'var(--signature-accent, #1EFFA2)' }}
        />
      </motion.div>
    </div>
  );
};

export default CustomCursor;
