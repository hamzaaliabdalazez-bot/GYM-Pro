"use client";

import { motion } from "framer-motion";
import Badge from "./Badge";
import GradientText from "./GradientText";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function SectionHeader({
  badge,
  title,
  titleAccent,
  description,
  align = "center",
  className = "",
}) {
  const alignments = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <motion.header
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.1 }}
      className={`mb-12 lg:mb-16 max-w-3xl ${alignments[align]} ${className}`}
    >
      {badge && (
        <motion.div variants={fadeUpVariants} transition={{ duration: 0.5 }}>
          <Badge className="mb-4">{badge}</Badge>
        </motion.div>
      )}

      <motion.h2
        variants={fadeUpVariants}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 lg:mb-6 tracking-tight"
      >
        {title}
        {titleAccent && (
          <>
            {" "}
            <GradientText>{titleAccent}</GradientText>
          </>
        )}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUpVariants}
          transition={{ duration: 0.5 }}
          className="text-base lg:text-lg text-zinc-400 leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.header>
  );
}
