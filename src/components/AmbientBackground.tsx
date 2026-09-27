import { useEffect, useRef, useState } from 'react';

export default function AmbientBackground() {
  const orbRef = useRef<HTMLDivElement>(null);
  const [orbSize, setOrbSize] = useState<number>(300);

  useEffect(() => {
    // Detect if device is a touch screen (mobile, tablet, iPad, etc.) or desktop with fine pointer
    const isTouchDevice =
      !window.matchMedia('(pointer: fine)').matches ||
      'ontouchstart' in window ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);

    let W = typeof window !== 'undefined' ? window.innerWidth : 800;
    let H = typeof window !== 'undefined' ? window.innerHeight : 600;

    // Calculate appropriate orb size based on viewport size & device type
    const calculateOrbRadius = (width: number, height: number) => {
      if (isTouchDevice) {
        // Mobile / Tablet: Prominent size (250px - 320px) matching Desktop presence, bouncing strictly within screen boundaries
        const diameter = Math.min(320, Math.max(250, Math.min(width, height) * 0.72));
        setOrbSize(diameter);
        return diameter / 2;
      } else {
        setOrbSize(350);
        return 175;
      }
    };

    let radius = calculateOrbRadius(W, H);

    // Initial position: center of screen clamped to boundary limits
    let x = Math.max(radius, Math.min(W - radius, W / 2));
    let y = Math.max(radius, Math.min(H - radius, H / 2));

    // Target for desktop pointer tracking
    let targetX = x;
    let targetY = y;

    // Random initial bounce velocity vector for mobile/tablet
    const targetSpeed = 2.2;
    const initialAngle = Math.random() * Math.PI * 2;
    let vx = Math.cos(initialAngle) * targetSpeed;
    let vy = Math.sin(initialAngle) * targetSpeed;

    let animationFrameId: number;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isTouchDevice) {
        targetX = e.clientX;
        targetY = e.clientY;
      }
    };

    if (!isTouchDevice) {
      window.addEventListener('pointermove', handlePointerMove);
    }

    const animate = () => {
      if (isTouchDevice) {
        // --- MOBILE / TABLET RANDOM BOUNCE BEHAVIOR ---
        x += vx;
        y += vy;

        // Bounce off left boundary (strictly inside screen)
        if (x - radius <= 0) {
          x = radius;
          vx = Math.abs(vx) * (0.9 + Math.random() * 0.2);
          vy += (Math.random() - 0.5) * 0.4;
        } 
        // Bounce off right boundary (strictly inside screen)
        else if (x + radius >= W) {
          x = W - radius;
          vx = -Math.abs(vx) * (0.9 + Math.random() * 0.2);
          vy += (Math.random() - 0.5) * 0.4;
        }

        // Bounce off top boundary (strictly inside screen)
        if (y - radius <= 0) {
          y = radius;
          vy = Math.abs(vy) * (0.9 + Math.random() * 0.2);
          vx += (Math.random() - 0.5) * 0.4;
        } 
        // Bounce off bottom boundary (strictly inside screen)
        else if (y + radius >= H) {
          y = H - radius;
          vy = -Math.abs(vy) * (0.9 + Math.random() * 0.2);
          vx += (Math.random() - 0.5) * 0.4;
        }

        // Normalize velocity vector to maintain smooth, constant ambient motion
        const currSpeed = Math.hypot(vx, vy);
        if (currSpeed > 0) {
          vx = (vx / currSpeed) * targetSpeed;
          vy = (vy / currSpeed) * targetSpeed;
        }
      } else {
        // --- DESKTOP POINTER BEHAVIOR ---
        x += (targetX - x) * 0.08;
        y += (targetY - y) * 0.08;
      }

      // Render transform
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    const handleResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      radius = calculateOrbRadius(W, H);

      // Clamp position strictly within screen boundaries on screen rotate/resize
      x = Math.max(radius, Math.min(W - radius, x));
      y = Math.max(radius, Math.min(H - radius, y));
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      if (!isTouchDevice) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-transparent" aria-hidden="true">
      {/* Background Layer 1: Ambient Environment Orbs */}
      <div className="absolute top-[5%] left-[10%] w-[50vw] h-[50vw] rounded-full bg-[var(--color-ash-gray)]/20 dark:bg-[var(--color-smoke)]/20 blur-[120px] animate-orb-1 pointer-events-none" />
      <div className="absolute bottom-[5%] right-[5%] w-[60vw] h-[60vw] rounded-full bg-[var(--color-smoke)]/20 dark:bg-[var(--color-graphite)]/15 blur-[120px] animate-orb-2 pointer-events-none" />

      {/* 
        Background Layer 2: The Bouncing / Tracking Orb
        Mobile & Touch: Bounces randomly 100% inside screen boundaries with rich visibility
        Desktop: Smooth cursor tracking
      */}
      <div
        ref={orbRef}
        style={{ width: `${orbSize}px`, height: `${orbSize}px` }}
        className="absolute top-0 left-0 rounded-full
          blur-[45px] sm:blur-[60px] md:blur-[75px]
          bg-[radial-gradient(circle,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.45)_45%,transparent_70%)]
          dark:bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.45)_50%,transparent_70%)]
          max-md:bg-[radial-gradient(circle,rgba(0,0,0,1)_0%,rgba(0,0,0,0.75)_45%,rgba(0,0,0,0.35)_70%,transparent_100%)]
          max-md:dark:bg-[radial-gradient(circle,rgba(255,255,255,1)_0%,rgba(255,255,255,0.95)_50%,rgba(255,255,255,0.5)_75%,transparent_100%)]
          will-change-transform opacity-90"
        // className="absolute top-0 left-0 rounded-full blur-[45px] sm:blur-[60px] md:blur-[75px] bg-[radial-gradient(circle,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.45)_45%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(0,0,0,1)_0%,rgba(0,0,0,0.75)_50%,transparent_70%)] will-change-transform opacity-90"
      />
    </div>
  );
}
