
import { motion } from "framer-motion";
import {
  Users,
  Globe,
  Calendar,
} from "lucide-react";

import heroImage from "../../assets/hero-speaker.jpg";

const stats = [
  { icon: Users, value: "20+", label: "Industry Speakers" },
  { icon: Globe, value: "4+", label: "Countries" },
  { icon: Calendar, value: "15+", label: "Technical Sessions" },
  { icon: Users, value: "150+", label: "Delegates" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function SpeakersHero() {
  return (
    <>
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative overflow-hidden bg-[#0a0e1a] min-h-[720px] lg:min-h-[730px]"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />

          {/* Light Overlay */}
          <div className="absolute inset-0 bg-black/35"></div>

          {/* Golden Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/45 via-[#0a0e1a]/20 to-transparent"></div>

          {/* Extra Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,#d4af3720,transparent_60%)]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 min-h-[720px] lg:min-h-[800px] flex flex-col justify-center">

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeInLeft}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-px w-10 bg-amber-500" />

              <span className="text-amber-400 text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
                Meet Our Industry Leaders
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight text-white"
            >
              Our{" "}
              <span className="bg-gradient-to-b from-amber-300 to-amber-600 bg-clip-text text-transparent">
                Speakers
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-gray-200 text-lg md:text-xl leading-8 max-w-2xl"
            >
              Learn from India's leading Electrical, Energy & Utility experts
              sharing innovative ideas, real-world experience and future-ready
              technologies shaping tomorrow's power sector.
            </motion.p>
          </motion.div>

        </div>
      </motion.section>

      {/* Stats Bar */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-20 -mt-24"
      >
        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl border border-[#D6AD55]/45 border-b-4 border-b-[#D6AD55] bg-[#1C364B] px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-2xl"
          >
            {stats.map(({ icon: Icon, value, label }, i) => (
              <motion.div
                key={label}
                variants={scaleUp}
                className={`flex flex-col items-center text-center gap-2 ${
                  i !== stats.length - 1
                    ? "md:border-r md:border-amber-500/20"
                    : ""
                }`}
              >
                <Icon
                  className="text-amber-400"
                  size={28}
                  strokeWidth={1.5}
                />

                <span className="text-3xl md:text-4xl font-bold text-white">
                  {value}
                </span>

                <span className="text-sm text-gray-400">
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </motion.section>
    </>
  );
}
