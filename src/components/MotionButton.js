"use client";

import { motion } from "framer-motion";

const springConfig = {
  type: "spring",
  stiffness: 400,
  damping: 20,
};

export default function MotionButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled = false,
  icon,
  iconPosition = "right",
  fullWidth = false,
}) {
  const baseStyles = `
    relative font-semibold rounded-full 
    transition-colors duration-200
    inline-flex items-center justify-center gap-2
    focus-visible:outline-none focus-visible:ring-2 
    focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black
  `;

  const variantStyles = {
    primary: `
      bg-gradient-to-r from-red-600 to-red-500 text-white 
      shadow-lg shadow-red-500/20
      hover:from-red-500 hover:to-orange-500
      hover:shadow-xl hover:shadow-red-500/30
    `,
    secondary: `
      bg-transparent border-2 border-white/20 text-white 
      hover:bg-white/5 hover:border-white/40
    `,
    outline: `
      bg-transparent border-2 border-red-500/50 text-red-500 
      hover:bg-red-500/10 hover:border-red-500
    `,
    ghost: `
      bg-white/5 text-white 
      hover:bg-white/10
    `,
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "";
  const widthStyles = fullWidth ? "w-full" : "";

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={springConfig}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${disabledStyles}
        ${widthStyles}
        ${className}
      `}
    >
      {iconPosition === "left" && icon}
      <span>{children}</span>
      {iconPosition === "right" && icon}
    </motion.button>
  );
}
