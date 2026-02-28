"use client";

import { forwardRef } from "react";

const SectionWrapper = forwardRef(function SectionWrapper(
  {
    children,
    className = "",
    as: Component = "section",
    containerSize = "default",
    padding = "default",
    id,
  },
  ref
) {
  const containerSizes = {
    sm: "max-w-4xl",
    default: "max-w-7xl",
    lg: "max-w-[1400px]",
    full: "max-w-full",
  };

  const paddingStyles = {
    none: "",
    sm: "py-16",
    default: "py-20 lg:py-24",
    lg: "py-24 lg:py-32",
  };

  return (
    <Component
      ref={ref}
      id={id}
      className={`relative ${paddingStyles[padding]} ${className}`}
    >
      <div className={`${containerSizes[containerSize]} mx-auto px-4 sm:px-6 lg:px-8`}>
        {children}
      </div>
    </Component>
  );
});

export default SectionWrapper;
