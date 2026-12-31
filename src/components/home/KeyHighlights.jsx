
import { motion } from "framer-motion";
import {
  Trophy,
  BookOpen,
  ArrowUpRight,
  Check,
} from "lucide-react";

const highlights = [
  {
    icon: Trophy,
    number: "01",
    label: "RECOGNITION & EXCELLENCE",
    title: "Excellence Awards Ceremony",
    desc: "Celebrating outstanding achievements, innovation and leadership across the Electrical & Power Industry.",
    points: [
      "Industry Recognition",
      "Trophy & Certificate",
      "Extensive Media Coverage",
      "Networking with Industry Leaders",
    ],
  },
  {
    icon: BookOpen,
    number: "02",
    label: "INSIGHTS & KNOWLEDGE",
    title: "Knowledge Sharing Sessions",
    desc: "Gain insights from experts through technical discussions, case studies and future-focused presentations.",
    points: [
      "Emerging Technologies",
      "Smart Grid & AI",
      "Renewable Energy",
      "Expert Panel Discussions",
    ],
  },
];

const smoothEase = [0.16, 1, 0.3, 1];

const KeyHighlights = () => {
  return (
    <section className="relative mt-24">

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="mb-11 flex flex-col justify-between gap-5 md:flex-row md:items-end"
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[3px] w-9 rounded-full bg-[#D6A92D]" />
            <span className="text-xs font-bold uppercase tracking-[2.5px] text-[#B98823]">
              Key Highlights
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-[#081321] sm:text-4xl lg:text-[44px]">
            Why Attend <span className="text-[#B98823]">ETES 2026?</span>
          </p>
        </div>

        <p className="max-w-md text-sm leading-7 text-slate-500 md:text-right">
          Experience industry recognition, meaningful connections and
          knowledge that moves the electrical industry forward.
        </p>
      </motion.div>

      {/* Highlight Cards */}
      <div className="grid gap-5 lg:grid-cols-2">

        {highlights.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
                ease: smoothEase,
              }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-[26px] border border-[#234057] bg-[#10283D] p-7 shadow-[0_12px_35px_rgba(8,19,33,0.06)] transition-all duration-300 hover:border-[#F3C548]/50 hover:shadow-[0_22px_45px_rgba(8,19,33,0.14)] sm:p-9"
            >

              {/* Decorative Circle */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/[0.04] transition-transform duration-700 group-hover:scale-125" />

              {/* Top Row */}
              <div className="relative flex items-center justify-between">
            

                <ArrowUpRight
                  size={21}
                  className="text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F3C548]"
                />
              </div>

              {/* Icon & Label */}
              <div className="relative mt-8 flex items-center gap-4">
             

                <span className="text-[10px] font-bold uppercase tracking-[1.8px] text-slate-400">
                  {card.label}
                </span>
              </div>

              {/* Main Content */}
              <div className="relative mt-7">
                <p className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-[27px]">
                  {card.title}
                </p>

                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
                  {card.desc}
                </p>
              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-white/10" />

              {/* Points */}
              <ul className="relative grid gap-4 sm:grid-cols-2">
                {card.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-[13px] font-medium text-slate-300"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F3C548]/10 text-[#F3C548]">
                      <Check size={12} strokeWidth={2.5} />
                    </span>

                    {point}
                  </li>
                ))}
              </ul>

              {/* Bottom Accent */}
              <div className="relative mt-9 h-[3px] w-12 rounded-full bg-[#F3C548]/60 transition-all duration-500 group-hover:w-24 group-hover:bg-[#F3C548]" />

            </motion.div>
          );
        })}

      </div>
    </section>
  );
};

export default KeyHighlights;
