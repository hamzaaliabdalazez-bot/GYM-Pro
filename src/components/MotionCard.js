"use client";

import { motion } from "framer-motion";

const springConfig = {
  type: "spring",
  stiffness: 300,
  damping: 25,
};

export default function MotionCard({
  children,
  className = "",
  hoverLift = true,
  hoverScale = true,
  as = "div",
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      whileHover={{
        y: hoverLift ? -6 : 0,
        scale: hoverScale ? 1.01 : 1,
      }}
      transition={springConfig}
      className={className}
    >
      {children}
    </Component>
  );
}
