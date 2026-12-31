
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import about1 from "../../assets/about3.avif";
import about2 from "../../assets/about4.avif";

const fadeInLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 80 },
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
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export default function AboutHero() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="pt-32 pb-24 min-h-screen border-b border-[#e8b84b]/20 overflow-visible"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:mt-12"
        >
          <motion.span
            variants={fadeInLeft}
            className="flex items-center gap-3 text-[#f3d488] uppercase tracking-[5px] text-sm before:content-[''] before:w-9 before:h-px before:bg-[#c9962f]"
          >
            About ETES
          </motion.span>

          <motion.p
            variants={fadeInLeft}
            className="font-['Playfair_Display',serif] font-bold text-5xl md:text-6xl mt-6 leading-[1.05] text-[#e8b84b] [text-shadow:0_0_40px_rgba(232,184,75,0.25)]"
          >
            International Electrical Energy Business Event
          </motion.p>

          <motion.p
            variants={fadeInLeft}
            className="text-gray-400 mt-8 leading-8 max-w-md"
          >
            ETES is India's premier platform connecting manufacturers, EPC
            companies, utilities, consultants, government organizations,
            technology providers and global innovators under one roof.
          </motion.p>

          <Link
            to="/about-details"
            className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-[35px] bg-gradient-to-r from-[#c9962f] to-[#e8b84b] text-[#1a1305] font-semibold uppercase tracking-wider text-sm hover:brightness-110 transition"
          >
            Learn More
          </Link>
        </motion.div>

        {/* Images */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6"
        >
          <motion.img
            variants={fadeInRight}
            whileHover={{ scale: 1.05, rotate: -2 }}
            transition={{ duration: 0.3 }}
            src={about1}
            alt="ETES event"
            className="rounded-4xl w-[320px] h-[380px] object-cover border-2 border-[#e8b84b] shadow-[0_0_35px_rgba(232,184,75,0.4)] mx-auto"
          />

          <motion.img
            variants={fadeInRight}
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.3 }}
            src={about2}
            alt="ETES event"
            className="rounded-3xl w-[340px] h-[420px] object-cover mt-34 border-2 border-[#e8b84b] shadow-[0_0_35px_rgba(232,184,75,0.4)] mx-auto"
          />
        </motion.div>

      </div>
    </motion.section>
  );
}
