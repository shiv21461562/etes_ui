
import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Users,
  Mic,
  Globe,
  User,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    icon: CalendarDays,
    big: "Coming Soon",
    small: "Date Announcement",
    label: "Event Date",
  },
  {
    icon: MapPin,
    big: "To Be Announced",
    small: "Stay Tuned",
    label: "Event Venue",
  },
  {
    icon: Users,
    big: "50+",
    small: "",
    label: "Participants",
  },
  {
    icon: Mic,
    big: "20+",
    small: "",
    label: "Speakers",
  },
  {
    icon: Globe,
    big: "4+",
    small: "",
    label: "Countries",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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

export default function RegistrationHero() {
  const scrollToForm = () => {
    document
      .getElementById("registration-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative overflow-hidden px-6 py-20 md:px-12 md:py-28"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        {/* Announcement Badge */}
        <motion.div
          variants={fadeInUp}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#D6AD55]/40 bg-[#E8B84B]/10 px-5 py-2.5"
        >
          <Sparkles size={15} className="text-[#E8B84B]" />

          <span className="text-xs font-bold uppercase tracking-[2px] text-[#F3D488]">
            Get Ready for What's Next
          </span>

          <span className="h-2 w-2 animate-pulse rounded-full bg-[#E8B84B]" />
        </motion.div>

        {/* Main Heading */}
<motion.p
  variants={fadeInUp}
  className="mb-5 whitespace-nowrap text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl"
>
  <span className="text-white">Register for </span>
  <span className="text-[#E8B84B]">ETES 2026</span>
</motion.p>

        <motion.h2
          variants={fadeInUp}
          className="mb-6 text-xl font-semibold text-white/80 md:text-2xl"
        >
          India's Premier Energy &amp; Technology Event
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          Join industry professionals, innovators, and thought leaders
          at an exciting platform celebrating innovation and the future
          of the energy industry.

          <span className="mt-3 block font-semibold text-[#E8B84B]">
            ✦ Something Big Is Coming! ✦
          </span>
        </motion.p>

        {/* Stats */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto mb-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 md:gap-5"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={index}
                variants={scaleUp}
                whileHover={{
                  y: -5,
                  borderColor: "rgba(232,184,75,0.7)",
                }}
                className="group flex min-h-[145px] flex-col items-center justify-center rounded-xl border border-[#D6AD55]/25 bg-white/[0.04] p-4 text-center transition-all duration-300 hover:bg-white/[0.07]"
              >
                <div className="mb-3 flex justify-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6AD55]/30 bg-[#E8B84B]/10 text-[#E8B84B] transition-all duration-300 group-hover:bg-[#E8B84B]/20">
                    <Icon size={17} />
                  </div>
                </div>

                <div
                  className={`font-bold text-white ${
                    index < 2
                      ? "text-xs sm:text-sm"
                      : "text-lg"
                  }`}
                >
                  {stat.big}
                </div>

                {stat.small && (
                  <span className="mt-1 text-[10px] text-white/60">
                    {stat.small}
                  </span>
                )}

                <div className="mt-2 text-[10px] font-medium uppercase tracking-wider text-white/50">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Event Announcement Strip */}
        <motion.div
          variants={fadeInUp}
          className="mx-auto mb-10 flex max-w-2xl flex-col items-center justify-center gap-2 rounded-xl border border-[#D6AD55]/30 bg-[#23445B] px-6 py-5 sm:flex-row sm:gap-4"
        >
          <CalendarDays size={21} className="shrink-0 text-[#E8B84B]" />

          <p className="text-sm text-white/75">
            Event date and venue details will be announced soon.
          </p>

          <span className="whitespace-nowrap text-xs font-bold uppercase tracking-wider text-[#E8B84B]">
            Stay Tuned!
          </span>
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToForm}
            className="inline-flex items-center gap-3 rounded-xl border border-[#D6AD55] bg-[#E8B84B] px-8 py-4 text-sm font-bold tracking-wide text-[#1C364B] transition-all duration-300 hover:bg-[#F3D488]"
          >
            <User size={18} />
            REGISTER NOW
          </motion.button>
        </motion.div>

        {/* Trust Note */}
        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="text-sm text-white/60">
            Be part of India's exciting energy and technology community.
          </span>

          <span className="h-2 w-2 rounded-full bg-green-400" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
