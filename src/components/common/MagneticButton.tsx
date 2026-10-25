import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { soundEngine } from '../../hooks/useAudioHaptics';

interface MagneticButtonProps {
  children: React.ReactNode;
  magneticStrength?: number;
  variant?: 'primary' | 'secondary' | 'orange' | 'frost';
  asLink?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  onClick?: (e: React.MouseEvent<any>) => void;
  title?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  magneticStrength = 0.35,
  variant = 'primary',
  className = '',
  onClick,
  asLink = false,
  href,
  target,
  rel,
  title,
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  const [_, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 350, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const labelX = useTransform(smoothX, (val) => val * 0.28);
  const labelY = useTransform(smoothY, (val) => val * 0.28);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = asLink ? linkRef.current : ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = el.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    mouseX.set((clientX - centerX) * magneticStrength);
    mouseY.set((clientY - centerY) * magneticStrength);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    soundEngine.tick(850, 0.015);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleClick = (e: React.MouseEvent<any>) => {
    soundEngine.click(1300);
    if (onClick) onClick(e);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'orange':
        return 'bg-[#FF5722] text-white shadow-[0_4px_16px_rgba(255,87,34,0.25)] hover:shadow-[0_8px_24px_rgba(255,87,34,0.38)] border border-[#FF5722] hover:bg-[#F4511E]';
      case 'frost':
        return 'bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD] hover:bg-[#BAE6FD]/60 shadow-sm';
      case 'secondary':
        return 'bg-[#FAF8F5] text-[#1C1917] border border-[#E7E1D8] hover:border-[#1C1917]/40 shadow-sm hover:bg-white';
      default:
        return 'bg-[#1C1917] text-[#FAF8F5] shadow-sm hover:bg-black border border-[#1C1917]';
    }
  };

  const baseClasses = `relative inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold transition-colors duration-150 cursor-pointer select-none ${getVariantStyles()} ${className}`;

  if (asLink && href) {
    return (
      <motion.a
        ref={linkRef}
        href={href}
        target={target}
        rel={rel}
        title={title}
        style={{ x: smoothX, y: smoothY }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className={baseClasses}
      >
        <motion.span style={{ x: labelX, y: labelY }} className="relative z-10 flex items-center gap-2">
          {children}
        </motion.span>
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      title={title}
      style={{ x: smoothX, y: smoothY }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={baseClasses}
    >
      <motion.span style={{ x: labelX, y: labelY }} className="relative z-10 flex items-center gap-2">
        {children}
      </motion.span>
    </motion.button>
  );
};

export default MagneticButton;
