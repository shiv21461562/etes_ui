import { motion, MotionConfig } from "framer-motion";
import { Link } from "react-router-dom";

const rise = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function ContactCTA() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white px-4 py-10 sm:px-6 md:py-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 48, scale: 0.97 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.14, delayChildren: 0.25 },
            },
          }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#D6AD55]/45 border-b-4 border-b-[#D6AD55] bg-[#1C364B] px-6 py-8 text-center shadow-[0_30px_70px_-30px_rgba(28,54,75,0.7)] md:px-10 md:py-10"
        >
          {/* Dot pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          />

          {/* Floating badge */}
          <motion.div variants={rise} className="relative mb-5 flex justify-center md:absolute md:right-4 md:top-4 md:mb-0">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 py-2 pl-2 pr-4 text-left backdrop-blur"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D6AD55] text-[#1C364B]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />
                </svg>
              </span>
              <span>
                <span className="block text-sm font-bold text-white">ETES 2026</span>
                <span className="block text-xs text-white/70">5th Edition</span>
              </span>
            </motion.div>
          </motion.div>

          <div className="relative md:pt-12">
            <motion.p
              variants={rise}
              className="flex items-center justify-center gap-4 text-sm font-bold text-[#E8B84B] before:h-[2px] before:w-10 before:bg-[#D6AD55] before:content-[''] after:h-[2px] after:w-10 after:bg-[#D6AD55] after:content-['']"
            >
              Join our community
            </motion.p>

            <motion.p
              variants={rise}
              role="heading"
              aria-level={2}
              className="mx-auto mt-3 max-w-2xl font-['Playfair_Display',serif] text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl"
            >
              Be a Part of <span className="text-[#E8B84B]">ETES 2026</span>
            </motion.p>

            <motion.p variants={rise} className="mx-auto mt-3 max-w-xl text-sm leading-7 sm:text-base text-white/75">
              Talk to our team about registration, sponsorship, speaking
              opportunities and the latest event updates.
            </motion.p>

            <motion.div variants={rise}>
              <Link
                to="/contact"
                className="group mt-6 inline-flex items-center gap-4 rounded-full bg-[#D6AD55] py-1.5 pl-6 pr-1.5 font-bold text-[#1C364B] transition duration-500 hover:-translate-y-1 hover:bg-[#E8B84B] hover:shadow-[0_18px_35px_-12px_rgba(232,184,75,0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Contact us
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