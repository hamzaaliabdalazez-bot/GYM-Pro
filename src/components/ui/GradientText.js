export default function GradientText({ 
  children, 
  as: Component = "span",
  gradient = "default",
  className = "" 
}) {
  const gradients = {
    default: "from-red-500 to-orange-500",
    fire: "from-orange-500 to-yellow-500",
    purple: "from-purple-500 to-pink-500",
    blue: "from-blue-500 to-cyan-500",
  };

  return (
    <Component
      className={`
        text-transparent bg-clip-text bg-gradient-to-r
        ${gradients[gradient]}
        ${className}
      `}
    >
      {children}
    </Component>
  );
}
