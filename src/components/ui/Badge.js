export default function Badge({ 
  children, 
  variant = "default",
  size = "md",
  className = "" 
}) {
  const variants = {
    default: "text-red-500 bg-red-500/10 border-red-500/20",
    success: "text-green-500 bg-green-500/10 border-green-500/20",
    white: "text-white bg-white/10 border-white/20",
  };

  const sizes = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-1.5 text-sm",
    lg: "px-5 py-2 text-base",
  };

  return (
    <span
      className={`
        inline-block font-semibold tracking-wider uppercase 
        border rounded-full
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
