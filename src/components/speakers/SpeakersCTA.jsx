import { motion, MotionConfig } from "framer-motion";
import { Mic2 } from "lucide-react";
import { Link } from "react-router-dom";

const ease = [0.22, 1, 0.36, 1];

const card = {
  hidden: { opacity: 0, y: 48, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease, staggerChildren: 0.14, delayChildren: 0.25 },
  },
};

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export default function SpeakersCTA() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white px-4 py-10 sm:px-6 md:py-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={card}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#D6AD55]/45 border-b-4 border-b-[#D6AD55] bg-[#1C364B] px-6 py-10 text-center shadow-[0_30px_70px_-30px_rgba(28,54,75,0.7)] md:px-10"
        >
          {/* Soft rings */}
          {[180, 300, 420].map((size, i) => (
            <motion.div
              key={size}
              aria-hidden="true"
              style={{ width: size, height: size, x: "-50%", y: "-50%" }}
              animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 5, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-1/2 top-[4.5rem] rounded-full border border-[#D6AD55]/15"
            />
          ))}

          <div className="relative">
            <motion.div variants={rise} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D6AD55] text-[#1C364B] shadow-[0_0_28px_rgba(232,184,75,0.4)]">
              <Mic2 size={28} aria-hidden="true" />
            </motion.div>

            <motion.p
              variants={rise}
              role="heading"
              aria-level={2}
              className="mt-5 font-['Playfair_Display',serif] text-2xl font-bold text-white sm:text-3xl md:text-4xl"
            >
              Be a Part of <span className="text-[#E8B84B]">ETES 2026</span>
            </motion.p>

            <motion.p variants={rise} className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Share your expertise, inspire the industry and shape the future of energy.
            </motion.p>

            <motion.div variants={rise}>
              <Link
                to="/contact"
                className="group mt-6 inline-flex items-center gap-4 rounded-full bg-[#D6AD55] py-1.5 pl-6 pr-1.5 font-bold text-[#1C364B] transition duration-500 hover:-translate-y-1 hover:bg-[#E8B84B] hover:shadow-[0_18px_35px_-12px_rgba(232,184,75,0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Join as speaker
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-transform duration-500 group-hover:rotate-45">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}