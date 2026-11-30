import React from "react";

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Global Responsive Layout Container
 * Standardizes max-width (1240px) and horizontal gutters (px-5 sm:px-6 lg:px-8)
 * across Navbar, Hero, Benefits, all content sections, and Footer.
 */
export const Container: React.FC<ContainerProps> = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`w-full max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-8 ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export default Container;
