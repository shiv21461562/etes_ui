
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Users,
  Mic2,
  Building2,
  Globe2,
  TrendingUp,
  ArrowUpRight,
  ChevronRight,
  Layers3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: Zap,
    title: "Latest Technology",
    subtitle: "Discover what's next",
    desc: "Experience live demonstrations of next-generation electrical and energy innovations.",
    highlight: "Innovation in Action",
  },
  {
    icon: Users,
    title: "B2B Networking",
    subtitle: "Connect with the right people",
    desc: "Meet manufacturers, EPC companies, consultants and key decision makers.",
    highlight: "Build Valuable Connections",
  },
  {
    icon: Mic2,
    title: "Expert Sessions",
    subtitle: "Learn from industry leaders",
    desc: "Learn from keynote speakers, technical workshops and industry leaders.",
    highlight: "Knowledge That Moves Industry",
  },
  {
    icon: Building2,
    title: "20+ Brands",
    subtitle: "Explore leading companies",
    desc: "Explore products and solutions from India's leading electrical companies.",
    highlight: "Explore Industry Solutions",
  },
  {
    icon: Globe2,
    title: "Global Participation",
    subtitle: "A wider industry perspective",
    desc: "Connect with exhibitors and delegates from multiple countries.",
    highlight: "One Platform. Global Reach.",
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    subtitle: "Turn opportunities into growth",
    desc: "Generate leads, partnerships and long-term business opportunities.",
    highlight: "Create New Opportunities",
  },
];

const smoothEase = [0.16, 1, 0.3, 1];

export default function WhyAttend() {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  // Automatic content change every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const activeFeature = features[activeIndex];
  const ActiveIcon = activeFeature.icon;

  return (
    <section className="relative overflow-hidden bg-[#081321] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">

      <div className="mx-auto max-w-7xl">

        <div className="grid overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#07111D] p-3 shadow-2xl lg:grid-cols-[0.85fr_1.5fr] lg:gap-4 lg:p-4">

          {/* LEFT SIDE */}
          <div className="flex flex-col p-3 sm:p-5">

            <div className="mb-6 flex items-center gap-3 px-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F3C548]/20 bg-[#F3C548]/10 text-[#F3C548]">
                <Layers3 size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">
                  Why Attend ETES
                </p>
                <p className="text-xs text-slate-400">
                  Discover the experience
                </p>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = activeIndex === index;

                return (
                  <button
                    key={feature.title}
                    onClick={() => setActiveIndex(index)}
                    className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl px-3 py-3 text-left transition-all duration-300 sm:px-4 ${
                      isActive
                        ? "bg-white text-[#081321]"
                        : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeIndicator"
                        className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#F3C548]"
                        transition={{ duration: 0.3, ease: smoothEase }}
                      />
                    )}

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-[#F3C548]/15 text-[#B98823]"
                          : "bg-[#15263A] text-slate-400"
                      }`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold">
                        {feature.title}
                      </p>
                      <p className={`mt-0.5 text-[11px] ${
                        isActive ? "text-slate-500" : "text-slate-500"
                      }`}>
                        {feature.subtitle}
                      </p>
                    </div>

                    <ChevronRight
                      size={17}
                      className={isActive ? "text-[#B98823]" : "opacity-40"}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex min-h-[330px] flex-col overflow-hidden rounded-[22px] border border-white/[0.07] bg-[#10283D] p-6 sm:p-9 lg:min-h-[440px] lg:p-12">

            <div className="pointer-events-none absolute -bottom-16 -right-12 opacity-[0.035]">
              <ActiveIcon size={240} strokeWidth={1} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: smoothEase }}
                className="relative z-10 flex flex-1 flex-col"
              >
                <p className="text-xs font-bold tracking-wider text-[#F3C548]">
                  {String(activeIndex + 1).padStart(2, "0")}
                  <span className="mx-2 text-slate-500">/ 06</span>
                  <span className="ml-2 inline-block h-px w-12 bg-white/20 align-middle" />
                </p>

                <div className="mt-9 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F3C548]/20 bg-[#F3C548]/10 text-[#F3C548]">
                    <ActiveIcon size={25} />
                  </div>

                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    {activeFeature.title}
                  </h3>
                </div>

                <p className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-slate-200 sm:text-xl lg:text-2xl">
                  {activeFeature.desc}
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#F3C548]" />
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F3C548]">
                    {activeFeature.highlight}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
                  <p className="text-xs text-slate-400">
                    Be part of the next energy movement.
                  </p>

                  <button
                    onClick={() => navigate("/register")}
                    className="group flex items-center gap-3 rounded-full bg-[#F3C548] py-2 pl-5 pr-2 text-xs font-bold text-[#081321] transition-all hover:-translate-y-1 hover:bg-[#FFE08A]"
                  >
                    Become a Visitor
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#081321] text-[#F3C548]">
                      <ArrowUpRight size={17} />
                    </span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
