import { useEffect, useRef, useState } from 'react';

// ============================================================================
// BALL SIZE CONFIGURATION (Customize diameters in pixels here)
// ============================================================================
export const BALL_CONFIG = {
  mobile: 220,   // Mobile screens (< 768px)
  tablet: 250,   // Tablets & iPads (768px - 1023px)
  desktop: 260,  // Desktop & Laptops (>= 1024px)
};

export default function AmbientBackground() {
  const orbRef = useRef<HTMLDivElement>(null);
  const [orbSize, setOrbSize] = useState<number>(() => {
    if (typeof window === 'undefined') return BALL_CONFIG.desktop;
    const w = window.innerWidth;
    if (w < 768) return BALL_CONFIG.mobile;
    if (w < 1024) return BALL_CONFIG.tablet;
    return BALL_CONFIG.desktop;
  });

  useEffect(() => {
    let W = window.innerWidth;
    let H = window.innerHeight;

    // Detect touch / mobile mode
    const checkIsMobileOrTouch = () => {
      const isTouch =
        !window.matchMedia('(pointer: fine)').matches ||
        'ontouchstart' in window ||
        (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
      return isTouch || window.innerWidth < 1024;
    };

    let isMobileOrTouch = checkIsMobileOrTouch();

    // Determine current ball size & radius based on screen width
    const getBallDiameter = (width: number) => {
      if (width < 768) return BALL_CONFIG.mobile;
      if (width < 1024) return BALL_CONFIG.tablet;
      return BALL_CONFIG.desktop;
    };

    let currentDiameter = getBallDiameter(W);
    let radius = currentDiameter / 2;
    setOrbSize(currentDiameter);

    // Initial ball position strictly at viewport center
    let x = W / 2;
    let y = H / 2;

    // Desktop pointer target
    let targetX = x;
    let targetY = y;

    // --- Kinetic Autonomous Roaming & Physics Variables ---
    let wanderAngle = Math.random() * Math.PI * 2;
    let targetWanderAngle = wanderAngle;
    let angleChangeTimer = 0;
    const baseSpeed = 2.4; // Continuous lively glide speed on mobile/tablets

    let vx = Math.cos(wanderAngle) * baseSpeed;
    let vy = Math.sin(wanderAngle) * baseSpeed;

    // Gyroscope tilt vectors
    let tiltX = 0;
    let tiltY = 0;
    let hasGyroData = false;

    let animationFrameId: number;

    // 1. Desktop Pointer Tracking
    const handlePointerMove = (e: PointerEvent) => {
      if (!isMobileOrTouch) {
        targetX = e.clientX;
        targetY = e.clientY;
      }
    };

    // 2. Touch Move (Touch Screens)
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        const touch = e.touches[0];
        const dx = touch.clientX - x;
        const dy = touch.clientY - y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 350) {
          vx += (dx / dist) * 0.5;
          vy += (dy / dist) * 0.5;
        }
      }
    };

    // 3. Gyroscope / Device Orientation Event
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        hasGyroData = true;
        // gamma: Left (-35deg) to Right (+35deg)
        const rawTiltX = Math.max(-1, Math.min(1, e.gamma / 30));
        // beta: Top (-35deg) to Bottom (+35deg), offset by typical 45deg holding angle
        const rawTiltY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));

        tiltX = rawTiltX * 1.5;
        tiltY = rawTiltY * 1.5;
      }
    };

    // iOS 13+ permission request on first touch
    const requestGyroPermission = () => {
      if (
        typeof DeviceOrientationEvent !== 'undefined' &&
        typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission === 'function'
      ) {
        (DeviceOrientationEvent as unknown as { requestPermission: () => Promise<string> })
          .requestPermission()
          .then((res) => {
            if (res === 'granted') {
              window.addEventListener('deviceorientation', handleOrientation, { passive: true });
            }
          })
          .catch(() => {});
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchstart', requestGyroPermission, { once: true, passive: true });

    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    }

    // 4. Physics & Animation Frame Loop
    const animate = () => {
      if (isMobileOrTouch) {
        // --- Continuous Autonomous Wandering ---
        angleChangeTimer++;
        if (angleChangeTimer > 90 + Math.random() * 60) {
          // Pick a new smooth wandering direction every ~1.5 - 2.5s
          targetWanderAngle = Math.random() * Math.PI * 2;
          angleChangeTimer = 0;
        }

        // Smoothly interpolate angle
        wanderAngle += (targetWanderAngle - wanderAngle) * 0.04;
        const autoPushX = Math.cos(wanderAngle) * 0.25;
        const autoPushY = Math.sin(wanderAngle) * 0.25;

        vx += autoPushX;
        vy += autoPushY;

        // Apply Gyroscope Tilt if available
        if (hasGyroData) {
          vx += tiltX * 0.35;
          vy += tiltY * 0.35;
        }

        // Friction damping
        vx *= 0.98;
        vy *= 0.98;

        // Enforce active min/max speed so ball never stops moving
        const currentSpeed = Math.hypot(vx, vy);
        if (currentSpeed < 1.8) {
          const pushAngle = currentSpeed > 0 ? Math.atan2(vy, vx) : wanderAngle;
          vx = Math.cos(pushAngle) * 1.8;
          vy = Math.sin(pushAngle) * 1.8;
        } else if (currentSpeed > 5.5) {
          vx = (vx / currentSpeed) * 5.5;
          vy = (vy / currentSpeed) * 5.5;
        }

        x += vx;
        y += vy;

        // ====================================================================
        // STRICT VIEWPORT BOUNDARY CONTAINMENT (Will NEVER cross screen edges)
        // ====================================================================
        // Left boundary
        if (x - radius <= 0) {
          x = radius;
          vx = Math.abs(vx) * 0.95;
          wanderAngle = Math.atan2(vy, vx);
          targetWanderAngle = wanderAngle;
        }
        // Right boundary
        else if (x + radius >= W) {
          x = W - radius;
          vx = -Math.abs(vx) * 0.95;
          wanderAngle = Math.atan2(vy, vx);
          targetWanderAngle = wanderAngle;
        }

        // Top boundary
        if (y - radius <= 0) {
          y = radius;
          vy = Math.abs(vy) * 0.95;
          wanderAngle = Math.atan2(vy, vx);
          targetWanderAngle = wanderAngle;
        }
        // Bottom boundary
        else if (y + radius >= H) {
          y = H - radius;
          vy = -Math.abs(vy) * 0.95;
          wanderAngle = Math.atan2(vy, vx);
          targetWanderAngle = wanderAngle;
        }
      } else {
        // Desktop smooth cursor lerping
        x += (targetX - x) * 0.08;
        y += (targetY - y) * 0.08;
      }

      // Render hardware-accelerated transform
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    // 5. Screen Resize & Rotation Handler (Portrait <-> Landscape)
    const handleResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      isMobileOrTouch = checkIsMobileOrTouch();
      currentDiameter = getBallDiameter(W);
      radius = currentDiameter / 2;
      setOrbSize(currentDiameter);

      // Clamp ball inside updated viewport boundaries
      x = Math.max(radius, Math.min(W - radius, x));
      y = Math.max(radius, Math.min(H - radius, y));
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-transparent" aria-hidden="true">
      {/* Background Layer 1: Ambient Environment Orbs */}
      <div className="absolute top-[5%] left-[10%] w-[50vw] h-[50vw] rounded-full bg-[var(--color-ash-gray)]/20 dark:bg-[var(--color-smoke)]/20 blur-[160px] animate-orb-1 pointer-events-none" />
      <div className="absolute bottom-[5%] right-[5%] w-[60vw] h-[60vw] rounded-full bg-[var(--color-smoke)]/20 dark:bg-[var(--color-graphite)]/15 blur-[160px] animate-orb-2 pointer-events-none" />

      {/* 
        Background Layer 2: The Bouncing / Gyroscope Tracking Ball
        - Light Mode: Deep Black Radial Glow
        - Dark Mode: Pure White / Moonlight Radial Glow
      */}
      <div
        ref={orbRef}
        style={{ width: `${orbSize}px`, height: `${orbSize}px` }}
        className="absolute top-0 left-0 rounded-full blur-[16px] bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.65)_40%,rgba(0,0,0,0.25)_70%,transparent_100%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.65)_40%,rgba(255,255,255,0.25)_70%,transparent_100%)] will-change-transform pointer-events-none"
      />
    </div>
  );
}
