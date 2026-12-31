import React, { useEffect, useRef, useState } from "react";
import {
  Users,
  Building2,
  Globe,
  Award,
  Calendar,
  Clock,
  TrendingUp,
  Sparkles,
  Mic,
  Network,
  UserCheck,
  MessageSquare,
  Star,
  Zap,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, animate } from "framer-motion";

export default function EventStats() {
  const [counts, setCounts] = useState({
    visitors: 0,
    exhibitors: 0,
    countries: 0,
    speakers: 0,
    sessions: 0,
    partners: 0,
  });

  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const targets = {
      visitors: 5000,
      exhibitors: 200,
      countries: 40,
      speakers: 100,
      sessions: 50,
      partners: 150,
    };

    const duration = 2000;
    const stepTime = 30;
    const totalSteps = duration / stepTime;

    let currentStep = 0;
    const intervals = [];

    Object.keys(targets).forEach((key) => {
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / totalSteps;
        const value = Math.floor(progress * targets[key]);

        setCounts((prev) => ({
          ...prev,
          [key]: Math.min(value, targets[key]),
        }));

        if (currentStep >= totalSteps) {
          clearInterval(interval);
          setCounts((prev) => ({
            ...prev,
            [key]: targets[key],
          }));
        }
      }, stepTime);

      intervals.push(interval);
    });

    return () => intervals.forEach(clearInterval);
  }, [isVisible]);

  const statsData = [
    {
      id: "visitors",
      label: "Expected Visitors",
      icon: Users,
      suffix: "+",
    },
    {
      id: "exhibitors",
      label: "Global Exhibitors",
      icon: Building2,
      suffix: "+",
    },
    {
      id: "countries",
      label: "Participating Countries",
      icon: Globe,
      suffix: "+",
    },
    {
      id: "speakers",
      label: "Expert Speakers",
      icon: Mic,
      suffix: "+",
    },
    {
      id: "sessions",
      label: "Technical Sessions",
      icon: Clock,
      suffix: "+",
    },
    {
      id: "partners",
      label: "Industry Partners",
      icon: Award,
      suffix: "+",
    },
  ];

  const featuresData = [
    {
      icon: Sparkles,
      title: "Innovation Hub",
      description:
        "Discover cutting-edge technologies and breakthrough solutions",
    },
    {
      icon: Network,
      title: "Global Networking",
      description: "Connect with industry leaders from 40+ countries",
    },
    {
      icon: TrendingUp,
      title: "Business Growth",
      description:
        "Generate leads, partnerships, and business opportunities",
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description:
        "Showcase your brand to 5000+ industry professionals",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1C364B] py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full border border-[#E8B84B]/10" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full border border-[#E8B84B]/10" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D6AD55]/30 bg-[#23445B] px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#E8B84B]">
            <Calendar size={16} />
            Event Statistics 2026
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
            Discover the scale and impact of India's premier electrical and
            energy technology event
          </p>
        </div>

        {/* Key Features */}
        <div className="mb-20">

          <div className="mb-12 text-center">
            <h3 className="text-3xl font-bold text-white">
              What Makes{" "}
              <span className="text-[#E8B84B]">ETES Unique</span>
            </h3>

            <p className="mt-3 text-sm text-white/55">
              Four pillars that define the ETES experience
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuresData.map((feature, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-[#D6AD55]/25 bg-[#23445B] p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#E8B84B]/70 hover:bg-[#294B62]"
              >
                {/* Top Accent */}
                <div className="absolute left-1/2 top-0 h-[3px] w-0 -translate-x-1/2 rounded-full bg-[#E8B84B] transition-all duration-500 group-hover:w-20" />

                <div className="relative z-10">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E8B84B]/30 bg-[#1C364B] text-[#E8B84B] transition-all duration-300 group-hover:border-[#E8B84B]/60 group-hover:bg-[#172F42]">
                    <feature.icon size={25} strokeWidth={1.8} />
                  </div>

                  <h4 className="text-lg font-semibold text-white">
                    {feature.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

 {/* Live Counters */}
<div className="rounded-3xl border border-[#E8B84B] bg-[#1C364B] px-4 py-10 md:px-8">
  <div className="mb-9 text-center">
    <h3 className="text-2xl font-bold text-white md:text-3xl">Event at a Glance</h3>
    <div className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-[#E8B84B]" />
  </div>

  <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:divide-x md:divide-[#E8B84B]/40">
    {[
      { icon: Zap, to: 24, suffix: "/7", label: "Event Coverage" },
      { icon: UserCheck, to: 200, suffix: "+", label: "VIP Attendees" },
      { icon: Star, to: 4.9, decimals: 1, suffix: "/5", label: "Satisfaction Rating" },
      { icon: MessageSquare, to: 85, suffix: "%", label: "Interaction Rate" },
    ].map(({ icon: Icon, to, decimals = 0, suffix, label }, i) => (
      <motion.div
        key={label}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: i * 0.1 }}
        className="px-3 text-center"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E8B84B] text-[#E8B84B]">
          <Icon size={23} strokeWidth={1.7} />
        </span>

        <p className="mt-4 text-4xl font-bold tabular-nums text-white md:text-5xl">
          <motion.span
            viewport={{ once: true }}
            onViewportEnter={(entry) =>
              animate(0, to, {
                duration: 1.8,
                ease: "easeOut",
                onUpdate: (v) => (entry.target.textContent = v.toFixed(decimals)),
              })
            }
          >
            0
          </motion.span>
          <span className="text-2xl text-[#E8B84B] md:text-3xl">{suffix}</span>
        </p>

        <p className="mt-2 text-sm text-slate-300">{label}</p>
      </motion.div>
    ))}
  </div>
</div>



        {/* CTA */}
{/* CTA */}
<div className="mt-12 flex justify-center">
  <Link
    to="/contact"
    className="group inline-flex items-center gap-4 rounded-full bg-[#E8B84B] py-2 pl-7 pr-2 text-sm font-semibold text-[#1C364B] transition-colors duration-300 hover:bg-white"
  >
    Join ETES 2026
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C364B] text-[#E8B84B]">
      <ArrowRight size={18} />
    </span>
  </Link>
</div>

      </div>
    </section>
  );
}