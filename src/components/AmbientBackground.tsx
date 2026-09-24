import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function AmbientBackground() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Determine if device has a precise pointer (desktop) vs touch (mobile/tablet)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    
    // Initialize target and current positions in center of viewport
    let targetX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
    let targetY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;
    let currentX = targetX;
    let currentY = targetY;
    
    let animationFrameId: number;

    const setRandomTarget = () => {
      targetX = Math.random() * window.innerWidth;
      targetY = Math.random() * window.innerHeight;
    };

    let handlePointerMove: (e: PointerEvent) => void;

    if (hasFinePointer) {
      // Desktop: precise pointer tracking
      handlePointerMove = (e: PointerEvent) => {
        targetX = e.clientX;
        targetY = e.clientY;
      };
      window.addEventListener('pointermove', handlePointerMove);
    } else {
      // Mobile: set initial random target
      setRandomTarget();
    }

    const animate = () => {
      if (!hasFinePointer) {
        // --- MOBILE/TABLET BEHAVIOR ---
        // Calculate distance to current random target
        const dx = targetX - currentX;
        const dy = targetY - currentY;
        const dist = Math.hypot(dx, dy);
        
        // If the orb gets within 150px of its target, pick a new random target BEFORE it stops.
        // This guarantees continuous, smooth, organic curving movement without sudden stops or jumps.
        if (dist < 150) {
          setRandomTarget();
        }

        // Extremely slow lerp for a floating, ambient drift
        currentX += (targetX - currentX) * 0.006;
        currentY += (targetY - currentY) * 0.006;
      } else {
        // --- DESKTOP BEHAVIOR ---
        // Faster magnetic lag to follow the cursor smoothly
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
      }

      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const startTimer = setTimeout(() => {
      animate();
    }, 1000);

    const handleResize = () => {
      if (!hasFinePointer) {
        // Ensure targets stay within visible boundaries if device is rotated
        targetX = Math.min(targetX, window.innerWidth);
        targetY = Math.min(targetY, window.innerHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(startTimer);
      if (hasFinePointer && handlePointerMove) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-transparent">
      
      {/* Background Layer 1: Ambient Environment Orbs */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -80, 40, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[10%] w-[50vw] h-[50vw] rounded-full bg-[var(--color-ash-gray)]/20 dark:bg-[var(--color-smoke)]/20 blur-[120px]"
      />
      
      <motion.div
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 100, -30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[5%] right-[5%] w-[60vw] h-[60vw] rounded-full bg-[var(--color-smoke)]/20 dark:bg-[var(--color-graphite)]/15 blur-[120px]"
      />

      {/* 
        Background Layer 2: The Black Blurry Cursor Orb
        Desktop: Magnetic cursor tracking
        Mobile: Continuous smooth floating path
      */}
      <div
        ref={orbRef}
        className="absolute top-0 left-0 w-[350px] h-[350px] rounded-full blur-[80px] bg-[radial-gradient(circle,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.25)_40%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(0,0,0,1)_0%,rgba(0,0,0,0.6)_45%,transparent_70%)] will-change-transform"
      />
      
    </div>
  );
}
