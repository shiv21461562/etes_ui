"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import service1 from "../../assets/services/services1.jpg";
import service2 from "../../assets/services/services2.jpg";
import service3 from "../../assets/services/services3.jpg";
import service4 from "../../assets/services/services4.jpg";
import service5 from "../../assets/services/services5.jpg";
import service6 from "../../assets/services/services6.jpg";

const services = [
  { title: "Meet Industry Leaders", image: service1, description: "Connect with renowned experts, innovators, and decision-makers driving the future of the electrical and energy industry." },
  { title: "Showcase Innovations", image: service2, description: "Present your latest technologies, products, and innovative solutions to a focused audience of industry professionals." },
  { title: "Panel Discussion & Networking", image: service3, description: "Participate in engaging panel discussions and networking sessions to exchange ideas and build powerful partnerships." },
  { title: "Stall Booking", image: service4, description: "Showcase your brand with premium exhibition stalls. Generate quality business leads and grow your business." },
  { title: "Speaker Slot", image: service5, description: "Grab a 15–20 minute speaker slot to share your expertise, inspire professionals, and build your brand." },
  { title: "Award Ceremony", image: service6, description: "Celebrate excellence by recognizing outstanding achievements, innovation, and leadership in the electrical sector." },
];

const arrowClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-[#10243A] transition hover:border-[#10243A] hover:bg-[#10243A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58A32]";

export default function Services() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const total = services.length;

  const next = () => {
    setAnimate(true);
    setIndex((i) => (i >= total ? i : i + 1));
  };

  const prev = () => {
    if (index > 0) {
      setAnimate(true);
      setIndex(index - 1);
      return;
    }
    // jump to the copy without animation, then slide back one
    setAnimate(false);
    setIndex(total);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimate(true);
        setIndex(total - 1);
      })
    );
  };

  // auto slide: one card every 2.5 seconds
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 2500);
    return () => clearInterval(timer);
  }, [paused]);

  // after the last card, silently return to the start
  useEffect(() => {
    if (index < total) return;
    const timer = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, 2000);
    return () => clearTimeout(timer);
  }, [index, total]);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1264px] px-6 sm:px-10 lg:px-16">
        {/* HEADER */}
        <div className="mx-auto max-w-[640px] text-center">
          <p className="mb-3 text-sm font-semibold text-[#A47C2B]">Experience ETES 2026</p>
          <h2 className="text-4xl font-bold tracking-tight text-[#10243A] sm:text-5xl">
            Conference Highlights
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-500">
            A comprehensive platform to connect, showcase, learn, and celebrate
            excellence in the electrical and energy industry.
          </p>
        </div>

        {/* SLIDER: only full cards are visible */}
        <div
          className="mt-10 touch-pan-y overflow-hidden py-3 [--n:1] sm:[--n:2] lg:[--n:3] xl:[--n:4]"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const diff = touchX.current - e.changedTouches[0].clientX;
            if (diff > 40) next();
            if (diff < -40) prev();
          }}
        >
          <div
            className={`flex gap-5 ${animate ? "transition-transform duration-700 ease-in-out" : ""}`}
            style={{ transform: `translateX(calc((100% + 20px) / var(--n) * ${-index}))` }}
          >
            {[...services, ...services].map(({ title, image, description }, i) => (
              <article
                key={i}
                className="group flex shrink-0 basis-[calc((100%-(var(--n)-1)*20px)/var(--n))] flex-col rounded-2xl border border-[#B58A32]/40 bg-[#10243A] p-2 text-center shadow-[0_8px_20px_-10px_rgba(16,36,58,0.4)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E2BD63]"
              >
                <div className="h-[160px] overflow-hidden rounded-xl">
                  <img
                    src={image.src || image}
                    alt={title}
                    draggable="false"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="px-3 pb-3 pt-4">
                  <h3 className="text-base font-bold leading-snug text-white">{title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-slate-300">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CONTROLS */}
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={prev} aria-label="Previous highlight" className={arrowClass}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={next} aria-label="Next highlight" className={arrowClass}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}