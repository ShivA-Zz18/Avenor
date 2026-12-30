import { useRef } from 'react';
import { m, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import type { AriaAttributes, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { EASE } from '@/constants/motion';

type ButtonVariant = 'primary' | 'outline';
type ButtonArrow = 'right' | 'up-right' | 'down' | 'up';

interface BaseProps extends AriaAttributes {
  children?: ReactNode;
  variant?: ButtonVariant;
  arrow?: ButtonArrow;
  iconOnly?: boolean;
  className?: string;
  onClick?: () => void;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  target?: '_blank' | '_self';
  rel?: string;
  type?: never;
  disabled?: never;
}

interface ActionButtonProps extends BaseProps {
  href?: undefined;
  target?: never;
  rel?: never;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export type MagneticLiquidButtonProps = LinkButtonProps | ActionButtonProps;

const arrowMap = {
  right: ArrowRight,
  'up-right': ArrowUpRight,
  down: ArrowDown,
  up: ArrowUp,
} as const;

const springConfig = { stiffness: 260, damping: 20 } as const;

export default function MagneticLiquidButton({
  children,
  href,
  target,
  rel,
  type = 'button',
  variant = 'primary',
  arrow = 'up-right',
  iconOnly = false,
  className = '',
  disabled = false,
  onClick,
  ...ariaProps
}: MagneticLiquidButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const boundsRef = useRef<DOMRect | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, springConfig);
  const y = useSpring(pointerY, springConfig);
  const Arrow = arrowMap[arrow];
  const isPrimary = variant === 'primary';

  const cacheBounds = () => {
    if (disabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = href ? anchorRef.current : buttonRef.current;
    boundsRef.current = target?.getBoundingClientRect() ?? null;
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (disabled || event.pointerType === 'touch' || !boundsRef.current) return;
    const bounds = boundsRef.current;
    pointerX.set(
      Math.max(-5, Math.min(5, (event.clientX - bounds.left - bounds.width / 2) * 0.08)),
    );
    pointerY.set(
      Math.max(-5, Math.min(5, (event.clientY - bounds.top - bounds.height / 2) * 0.08)),
    );
  };

  const resetPointer = () => {
    boundsRef.current = null;
    pointerX.set(0);
    pointerY.set(0);
  };

  const content = (
    <m.span
      className="relative z-10 flex items-center justify-center overflow-hidden"
      variants={{ rest: {}, hover: {} }}
    >
      {!iconOnly && (
        <span className="relative block overflow-hidden">
          <m.span
            variants={{ rest: { y: '0%' }, hover: { y: '-105%' } }}
            transition={{ duration: 0.48, ease: EASE }}
            className="block whitespace-nowrap"
          >
            {children}
          </m.span>
          <m.span
            aria-hidden="true"
            variants={{ rest: { y: '105%' }, hover: { y: '0%' } }}
            transition={{ duration: 0.48, ease: EASE }}
            className="absolute inset-0 block whitespace-nowrap text-obsidian"
          >
            {children}
          </m.span>
        </span>
      )}
      <m.span
        variants={{ rest: { x: 0, scale: 1 }, hover: { x: 4, scale: 1.05 } }}
        transition={{ duration: 0.48, ease: EASE }}
        className={iconOnly ? '' : 'ml-2'}
      >
        <Arrow size={iconOnly ? 17 : 15} strokeWidth={1.5} />
      </m.span>
    </m.span>
  );

  const classNameValue = `focus-ring group relative inline-flex h-11 items-center justify-center overflow-hidden rounded-full px-6 text-[13px] font-medium will-change-transform transition-shadow duration-500 ease-quiet ${
    isPrimary
      ? 'bg-text text-obsidian hover:shadow-[0_0_28px_rgba(0,200,255,0.22)]'
      : 'border border-white/[0.16] bg-transparent text-text hover:border-white/[0.38]'
  } ${iconOnly ? '!w-11 !px-0' : ''} ${disabled ? 'cursor-not-allowed opacity-60' : ''} ${className}`;

  const fillClass = isPrimary ? 'bg-signal' : 'bg-text';

  const inner = (
    <>
      <m.span
        aria-hidden="true"
        variants={{ rest: { y: '102%' }, hover: { y: '0%' } }}
        transition={{ duration: 0.48, ease: EASE }}
        className={`absolute inset-0 z-0 rounded-full ${fillClass}`}
      />
      {content}
    </>
  );

  if (href) {
    const resolvedRel =
      target === '_blank'
        ? Array.from(new Set([...(rel?.split(/\s+/) ?? []), 'noopener', 'noreferrer']))
            .filter(Boolean)
            .join(' ')
        : rel;

    return (
      <m.a
        ref={anchorRef}
        href={href}
        target={target}
        rel={resolvedRel}
        initial="rest"
        whileHover="hover"
        whileTap={{ scale: 0.965 }}
        style={{ x, y }}
        onClick={onClick}
        onPointerEnter={cacheBounds}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        className={classNameValue}
        {...ariaProps}
      >
        {inner}
      </m.a>
    );
  }

  return (
    <m.button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      initial="rest"
      whileHover={disabled ? undefined : 'hover'}
      whileTap={disabled ? undefined : { scale: 0.965 }}
      style={{ x, y }}
      onClick={onClick}
      onPointerEnter={cacheBounds}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className={classNameValue}
      {...ariaProps}
    >
      {inner}
    </m.button>
  );
}
