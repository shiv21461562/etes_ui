import { motion } from "framer-motion";
import { ArrowUpRight, Zap, Activity, Cpu, Leaf, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.16, 1, 0.3, 1];

const features = [
  {
    icon: Zap,
    title: "Smart Grid",
    desc: "AI powered intelligent distribution.",
  },
  {
    icon: Activity,
    title: "Predictive Maintenance",
    desc: "Reduce downtime with analytics.",
  },
  {
    icon: Cpu,
    title: "Digital Transformation",
    desc: "Modernizing utilities.",
  },
  {
    icon: Leaf,
    title: "Sustainable Energy",
    desc: "Greener, resilient systems.",
  },
];

const ConferenceVision = () => {
  const navigate = useNavigate();

  return (
    <section className="mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: smoothEase }}
        className="relative overflow-hidden rounded-[30px] border border-[#D6AD55]/35 bg-[#1C364B] p-5 shadow-[0_25px_70px_rgba(28,54,75,0.2)] sm:p-8 lg:p-10"
      >
        {/* Background Details */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#E8B84B]/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#E8B84B]/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#E8B84B]/[0.04] blur-[100px]" />

        {/* Top Label */}
        <div className="relative mb-9 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6AD55]/40 bg-[#E8B84B]/10 text-[#E8B84B]">
              <Sparkles size={19} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[2px] text-white">
                Conference Vision
              </p>
              <p className="mt-1 text-xs text-white/55">
                Shaping the next era of electrical technology
              </p>
            </div>
          </div>

          <span className="rounded-full border border-[#D6AD55]/40 bg-[#23445B] px-4 py-2 text-[10px] font-bold uppercase tracking-[1.8px] text-[#F3D488]">
            Innovation • Intelligence • Energy
          </span>
        </div>

        {/* Main Layout */}
        <div className="relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <p className="text-sm font-semibold text-[#E8B84B]">
              THE FUTURE IS INTELLIGENT
            </p>

      <p className="mt-5 text-center text-[clamp(18px,6vw,30px)] font-bold leading-[1.25] tracking-tight text-white sm:text-4xl lg:text-left xl:text-[42px]">
  <span className="block">Powering the Future with</span>
  <span className="mt-1 block text-[#E8B84B]">Artificial Intelligence.</span>
</p>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
              The conference will showcase AI-driven innovations, predictive
              maintenance, digital transformation, energy efficiency, smart
              grids and intelligent infrastructure that are redefining the
              future of electricity.
            </p>

            {/* CTA */}
            <div className="mt-7 flex justify-center lg:justify-start">
              <button
                onClick={() => navigate("/register")}
                className="group inline-flex items-center gap-4 rounded-full bg-[#E8B84B] py-2 pl-6 pr-2 text-sm font-bold text-[#1C364B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3D488]"
              >
                Register Now
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C364B] text-[#E8B84B] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={17} />
                </span>
              </button>
            </div>
          </motion.div>

          {/* RIGHT VIDEO */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: smoothEase }}
            className="relative"
          >
            {/* isolate keeps the rounded corners clean */}
            <div className="relative isolate overflow-hidden rounded-[24px]">
              <video
                className="block h-[280px] w-full object-cover sm:h-[360px] lg:h-[400px]"
                src="/videos/ai2.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>

            {/* Floating Caption */}
            <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl bg-[#23445B] px-4 py-3 sm:right-8">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8B84B]/10 text-[#E8B84B]">
                <Zap size={18} />
              </div>

              <div>
                <p className="text-xs font-bold text-white">Smarter Energy</p>
                <p className="mt-1 text-[10px] text-white/55">
                  Built for tomorrow
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FEATURE STRIP */}
        <div className="relative mt-12 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: smoothEase,
                }}
                className="group flex items-center gap-3 rounded-2xl border border-[#D6AD55]/20 bg-[#23445B] px-3.5 py-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6AD55]/60 hover:bg-[#294B62]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8B84B]/10 text-[#E8B84B] transition-all duration-300 group-hover:bg-[#E8B84B] group-hover:text-[#1C364B]">
                  <Icon size={17} />
                </div>

                <div>
                  <p className="text-sm font-bold leading-5 text-white">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-[18px] text-white/60">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default ConferenceVision;
