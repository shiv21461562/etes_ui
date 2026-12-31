import { motion } from "framer-motion";
import { Brain, PenTool, Link2 } from "lucide-react";

const cards = [
  {
    icon: Brain,
    title: "THINK",
    subtitle: "Innovate & Strategize",
    description:
      "A platform to foster innovative ideas and strategic thinking for power sector development and business growth.",
  },
  {
    icon: PenTool,
    title: "INK",
    subtitle: "Share Knowledge",
    description:
      "A forum for sharing knowledge, industry insights, and technological advancements.",
  },
  {
    icon: Link2,
    title: "LINK",
    subtitle: "Build Connections",
    description:
      "Connect with industry leaders, utilities, policymakers, entrepreneurs, consultants, and solution providers.",
  },
];

const smoothEase = [0.16, 1, 0.3, 1];

export default function ThinkInkLink() {
  return (
    <section className="relative overflow-hidden bg-[#081321] px-5 py-20 sm:px-8 lg:py-28">
      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Think. Ink. <span className="text-[#F3C548]">Link.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Transform ideas into innovation, share valuable knowledge, and
            create meaningful industry connections under one platform.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, subtitle, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 60, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: smoothEase }}
              className="group relative overflow-hidden rounded-2xl bg-white/10 p-[1.5px]"
            >
              {/* Border par ghoomti hui gold light */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-full bg-[conic-gradient(transparent_0deg,transparent_280deg,#F3C548_360deg)]"
              />

              <div className="relative h-full rounded-[15px] bg-[#10283D] p-8">
                {/* Floating icon */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, delay: index * 0.4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-fit"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F3C548]/10 text-[#F3C548] transition duration-500 group-hover:rotate-[360deg] group-hover:bg-[#F3C548] group-hover:text-[#10283D]">
                    <Icon size={24} />
                  </div>
                </motion.div>

                <h3 className="mt-6 text-2xl font-bold tracking-wide text-white">
                  {title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#F3C548]">
                  {subtitle}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {description}
                </p>
                <div className="mt-6 h-[2px] w-10 bg-[#F3C548] transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}