
import { motion } from "framer-motion";
import { Brain, PenTool, Link2, ArrowUpRight } from "lucide-react";

const cards = [
  {
    icon: Brain,
    number: "01",
    title: "THINK",
    subtitle: "Innovate & Strategize",
    description:
      "A platform to foster innovative ideas and strategic thinking for power sector development and business growth.",
  },
  {
    icon: PenTool,
    number: "02",
    title: "INK",
    subtitle: "Share Knowledge",
    description:
      "A forum for sharing knowledge, industry insights, and technological advancements.",
  },
  {
    icon: Link2,
    number: "03",
    title: "LINK",
    subtitle: "Build Connections",
    description:
      "Connect with industry leaders, utilities, policymakers, entrepreneurs, consultants, and solution providers.",
  },
];

const smoothEase = [0.16, 1, 0.3, 1];

export default function ThinkInkLink() {
  return (
    <section className="relative overflow-hidden bg-[#081321] px-5 py-20 sm:px-8 lg:py-24">

      {/* Background Details */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[350px] w-[350px] rounded-full bg-[#16709A]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#F3C548]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F3C548]/20 bg-[#F3C548]/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[2.5px] text-[#F3C548] sm:text-xs">
            The ETES Philosophy
          </span>

          <p className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px]">
            THINK
            <span className="mx-3 text-[#F3C548]">•</span>
            INK
            <span className="mx-3 text-[#F3C548]">•</span>
            LINK
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Transform ideas into innovation, share valuable knowledge, and
            create meaningful industry connections under one platform.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: smoothEase,
                }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#10283D] p-7 transition-all duration-300 hover:border-[#F3C548]/35 hover:shadow-[0_18px_45px_rgba(0,0,0,0.2)] sm:p-8"
              >

                {/* Top Detail */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[2px] text-[#F3C548]/70">
                    {card.number}
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F3C548]"
                  />
                </div>

             

                {/* Content */}
                <p className="mt-7 text-3xl font-bold tracking-wide text-white">
                  {card.title}
                </p>

                <p className="mt-2 text-sm font-semibold text-[#F3C548]">
                  {card.subtitle}
                </p>

                <p className="mt-5 text-sm leading-7 text-slate-400">
                  {card.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-8 h-[2px] w-10 rounded-full bg-[#F3C548]/60 transition-all duration-500 group-hover:w-20 group-hover:bg-[#F3C548]" />

              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 flex items-center justify-center gap-3 text-center"
        >
          <span className="h-px w-10 bg-[#F3C548]/30" />
          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-500 sm:text-xs">
            Ideas · Knowledge · Connections
          </p>
          <span className="h-px w-10 bg-[#F3C548]/30" />
        </motion.div>

      </div>
    </section>
  );
}
