import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export interface KineticButtonBaseProps {
  /** Optional icon rendered before the label */
  leadingIcon?: React.ReactNode;
  /** Whether to render the animated dual-arrow fly-through at the end */
  showArrow?: boolean;
  /** Disables the vertical kinetic text roll (useful during loading spinners) */
  disableSlotRoll?: boolean;
  /** Button content / label */
  children: React.ReactNode;
  /** Optional custom class names */
  className?: string;
}

export type KineticButtonAsButton = KineticButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type KineticButtonAsAnchor = KineticButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type KineticButtonProps = KineticButtonAsButton | KineticButtonAsAnchor;

/**
 * KineticButton
 *
 * High-conversion primary CTA component featuring:
 * 1. Solid verified #14C38E background and #0F172A text
 * 2. Cursor-following soft spotlight via direct DOM CSS variable mutation (0 re-renders)
 * 3. Kinetic text slot-roll with screen-reader safety and 0px layout shift
 * 4. Animated dual-arrow fly-through with matching cubic-bezier easing
 * 5. Specular surface depth and snappy spring press (active:scale-[0.97])
 */
export const KineticButton: React.FC<KineticButtonProps> = (props) => {
  const containerRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const {
    leadingIcon,
    showArrow,
    disableSlotRoll = false,
    className = '',
    children,
  } = props;

  const baseClasses =
    'group relative isolate overflow-hidden inline-flex items-center justify-center gap-2 bg-[#14C38E] text-[#0F172A] font-semibold rounded-lg shadow-sm hover:shadow-md hover:shadow-[#14C38E]/30 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none';

  const spotlightOverlay = (
    <>
      {/* Top Specular Inner Highlight */}
      <span
        className="absolute inset-x-0 top-0 h-px bg-white/45 pointer-events-none z-0"
        aria-hidden="true"
      />
      {/* Cursor-Following Soft Spotlight Overlay */}
      <span
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 motion-reduce:hidden"
        style={{
          background:
            'radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.38), transparent 72%)',
        }}
        aria-hidden="true"
      />
    </>
  );

  const content = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2 pointer-events-none">
      {leadingIcon}
      {disableSlotRoll ? (
        <span>{children}</span>
      ) : (
        <span className="relative inline-flex flex-col h-[1.25em] overflow-hidden leading-[1.25]">
          <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:transform-none motion-reduce:transition-none">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:hidden select-none pointer-events-none"
          >
            {children}
          </span>
        </span>
      )}
      {showArrow && (
        <span
          className="relative inline-flex w-4 h-4 overflow-hidden shrink-0"
          aria-hidden="true"
        >
          <ArrowRight
            className="w-4 h-4 text-[#0F172A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] translate-x-0 group-hover:translate-x-full group-hover:opacity-0 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none shrink-0"
            aria-hidden="true"
          />
          <ArrowRight
            className="w-4 h-4 text-[#0F172A] absolute inset-0 -translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden shrink-0"
            aria-hidden="true"
          />
        </span>
      )}
    </span>
  );

  if ('href' in props && props.href !== undefined) {
    const {
      href,
      target,
      rel,
      onMouseMove: userOnMouseMove,
      leadingIcon: _leadingIcon,
      showArrow: _showArrow,
      disableSlotRoll: _disableSlotRoll,
      className: _className,
      children: _children,
      ...anchorProps
    } = props as KineticButtonAsAnchor;

    return (
      <a
        ref={(el) => {
          containerRef.current = el;
        }}
        href={href}
        target={target}
        rel={rel}
        onMouseMove={(e) => {
          handleMouseMove(e);
          userOnMouseMove?.(e);
        }}
        className={`${baseClasses} ${className}`}
        {...anchorProps}
      >
        {spotlightOverlay}
        {content}
      </a>
    );
  }

  const {
    type = 'button',
    onClick,
    disabled,
    onMouseMove: userOnMouseMove,
    leadingIcon: _leadingIcon,
    showArrow: _showArrow,
    disableSlotRoll: _disableSlotRoll,
    className: _className,
    children: _children,
    ...buttonProps
  } = props as KineticButtonAsButton;

  return (
    <button
      ref={(el) => {
        containerRef.current = el;
      }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={(e) => {
        handleMouseMove(e);
        userOnMouseMove?.(e);
      }}
      className={`${baseClasses} ${className}`}
      {...buttonProps}
    >
      {spotlightOverlay}
      {content}
    </button>
  );
};
