"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import MotionButton from "@/components/MotionButton";
import { Badge, GradientText, IconArrowRight, IconArrowDown } from "@/components/ui";

const STATS = [
  { value: "10K+", label: "Active Members" },
  { value: "50+", label: "Expert Trainers" },
  { value: "100+", label: "Equipment" },
  { value: "24/7", label: "Open Hours" },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.2 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
      aria-hidden="true"
    >
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
      >
        <div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Badge */}
          <motion.div variants={fadeIn} custom={0.1}>
            <Badge>Transform Your Body</Badge>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={fadeIn}
            custom={0.2}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight"
          >
            PUSH YOUR
            <GradientText as="span" className="block">
              LIMITS
            </GradientText>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeIn}
            custom={0.3}
            className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-zinc-300 leading-relaxed"
          >
            Join the ultimate fitness experience. World-class equipment, expert trainers, 
            and a community that pushes you to achieve the impossible.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeIn}
            custom={0.4}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <MotionButton
              variant="primary"
              size="lg"
              icon={<IconArrowRight className="w-5 h-5" />}
            >
              Join Now
            </MotionButton>

            <MotionButton
              variant="secondary"
              size="lg"
              icon={<IconArrowDown className="w-5 h-5" />}
            >
              View Plans
            </MotionButton>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <StaggerContainer className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-500 uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <ScrollIndicator />
    </section>
  );
}
