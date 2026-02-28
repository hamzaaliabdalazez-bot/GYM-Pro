"use client";

import { motion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import MotionButton from "@/components/MotionButton";
import { 
  SectionWrapper, 
  SectionHeader, 
  IconArrowRight, 
  IconCheck, 
  IconX,
  IconShield,
  IconClock,
  IconStar,
} from "@/components/ui";

const PRICING_PLANS = [
  {
    name: "Basic",
    price: "29",
    description: "Perfect for beginners starting their fitness journey",
    features: [
      "Access to gym equipment",
      "Locker room access",
      "Free WiFi",
      "2 Group classes/week",
      "Basic fitness assessment",
    ],
    notIncluded: ["Personal trainer", "Nutrition plan", "Spa access"],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "59",
    description: "Most popular choice for serious fitness enthusiasts",
    features: [
      "Full gym access 24/7",
      "Unlimited group classes",
      "Personal trainer (2x/month)",
      "Custom workout plan",
      "Nutrition consultation",
      "Sauna & steam room",
      "Guest passes (2/month)",
    ],
    notIncluded: [],
    popular: true,
    cta: "Start Pro",
  },
  {
    name: "Elite",
    price: "99",
    description: "Ultimate package for maximum results",
    features: [
      "Everything in Pro",
      "Unlimited personal training",
      "Weekly nutrition coaching",
      "Recovery massage (2x/month)",
      "Private locker",
      "Priority class booking",
      "Exclusive member events",
      "Free merchandise",
    ],
    notIncluded: [],
    popular: false,
    cta: "Go Elite",
  },
];

const TRUST_BADGES = [
  { icon: IconShield, label: "Secure Payment" },
  { icon: IconClock, label: "Cancel Anytime" },
  { icon: IconStar, label: "4.9/5 Rating" },
];

function PricingCard({ plan }) {
  const isPopular = plan.popular;

  const cardStyles = isPopular
    ? "bg-gradient-to-b from-red-600/10 to-red-900/5 border-red-500/40 shadow-xl shadow-red-500/10"
    : "bg-white/[0.03] border-white/10 hover:border-white/20";

  return (
    <StaggerItem>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className={`relative h-full rounded-2xl border p-6 lg:p-8 transition-colors ${cardStyles}`}
      >
        {/* Popular Badge */}
        {isPopular && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
            <span className="px-4 py-1.5 bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
              Most Popular
            </span>
          </div>
        )}

        {/* Header */}
        <header className="text-center mb-6">
          <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
            {plan.name}
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            {plan.description}
          </p>
        </header>

        {/* Price */}
        <div className="flex items-baseline justify-center gap-1 mb-6">
          <span className="text-zinc-500 text-xl">$</span>
          <span className="text-5xl lg:text-6xl font-black text-white">
            {plan.price}
          </span>
          <span className="text-zinc-500">/mo</span>
        </div>

        {/* Divider */}
        <hr className={`border-t mb-6 ${isPopular ? "border-red-500/20" : "border-white/10"}`} />

        {/* Features */}
        <ul className="space-y-3 mb-8" role="list">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <IconCheck className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
              <span className="text-zinc-300 text-sm">{feature}</span>
            </li>
          ))}
          {plan.notIncluded.map((feature) => (
            <li key={feature} className="flex items-start gap-3 opacity-50">
              <IconX className="w-5 h-5 text-zinc-600 shrink-0 mt-0.5" />
              <span className="text-zinc-500 text-sm line-through">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <MotionButton
          variant={isPopular ? "primary" : "outline"}
          size="md"
          fullWidth
          icon={<IconArrowRight className="w-4 h-4" />}
        >
          {plan.cta}
        </MotionButton>

        {/* Guarantee */}
        <p className="text-center text-zinc-500 text-xs mt-4">
          30-day money-back guarantee
        </p>
      </motion.article>
    </StaggerItem>
  );
}

function TrustBadges() {
  return (
    <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-10 text-zinc-500">
      {TRUST_BADGES.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-2">
          <Icon className="w-5 h-5" />
          <span className="text-sm">{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Pricing() {
  return (
    <SectionWrapper className="bg-black overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" 
        aria-hidden="true"
      />

      <div className="relative z-10">
        <SectionHeader
          badge="Pricing Plans"
          title="Choose Your"
          titleAccent="Plan"
          description="Flexible membership options designed to fit your goals and budget. No hidden fees, cancel anytime."
        />

        {/* Pricing Cards */}
        <StaggerContainer
          as="div"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16"
          staggerDelay={0.1}
        >
          {PRICING_PLANS.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </StaggerContainer>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 p-6 bg-white/[0.03] rounded-2xl border border-white/10 mb-12"
        >
          <div className="text-center sm:text-left">
            <p className="text-white font-semibold">Need a custom plan for your team?</p>
            <p className="text-zinc-400 text-sm">Get special rates for groups of 10+</p>
          </div>
          <MotionButton variant="secondary" size="md">
            Contact Sales
          </MotionButton>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <TrustBadges />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
