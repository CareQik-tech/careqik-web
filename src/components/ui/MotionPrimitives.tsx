import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';

const smoothEase = [0.22, 1, 0.36, 1] as const;

export interface FadeInProps extends HTMLMotionProps<'div'> {
  delay?: number;
  className?: string;
  children?: React.ReactNode;
}

/**
 * FadeIn Primitive
 *
 * Subtle scroll reveal with ease [0.22, 1, 0.36, 1].
 * Zero bouncy springs, scaling, or decorative movement.
 * Respects prefers-reduced-motion by rendering immediately without vertical shift.
 */
export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  className = '',
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        ease: smoothEase,
        delay,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  className?: string;
  children?: React.ReactNode;
}

/**
 * StaggerContainer Primitive
 *
 * Orchestrates child StaggerItem entrances with staggerChildren: 0.08.
 * Respects prefers-reduced-motion.
 */
export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export interface StaggerItemProps extends HTMLMotionProps<'div'> {
  className?: string;
  children?: React.ReactNode;
}

/**
 * StaggerItem Primitive
 *
 * Subtle opacity 0 -> 1 and y 14 -> 0 child variant using ease [0.22, 1, 0.36, 1].
 * Respects prefers-reduced-motion.
 */
export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
            ease: smoothEase,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
