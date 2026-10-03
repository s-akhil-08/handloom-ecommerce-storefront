import { useMemo } from 'react';
import LiquidEther from './LiquidEther';
import { useTheme } from '../context/ThemeContext';

const FLUID_PALETTE_LIGHT = ['#5227FF', '#FF9FFC', '#B497CF'];
const FLUID_PALETTE_DARK = ['#5227FF', '#FF9FFC', '#B497CF'];

export default function AmbientBackground() {
  const { isDark } = useTheme();

  // Authentic Fluid signature palette from React Bits, seamlessly memoized to prevent unnecessary re-computations
  const etherColors = useMemo(() => {
    return isDark ? FLUID_PALETTE_DARK : FLUID_PALETTE_LIGHT;
  }, [isDark]);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-[-1] overflow-hidden bg-transparent" aria-hidden="true">
      <LiquidEther
        colors={etherColors}
        mouseForce={22}
        cursorSize={55}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={28}
        resolution={0.3}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.25}
        autoIntensity={1.9}
        takeoverDuration={0.25}
        autoResumeDelay={1500}
        autoRampDuration={0.6}
        lightMode={false}
        backgroundColor="#000000"
        className="w-full h-full opacity-100 dark:opacity-90"
      />
    </div>
  );
}
