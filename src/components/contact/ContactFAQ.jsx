
import { useState } from "react";
import { HelpCircle, Plus, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How can I register?",
    a: "Visit the Registration page and complete the online registration form to receive your confirmation.",
  },
  {
    q: "How can I become an exhibitor?",
    a: "Contact our sales team for booth booking and sponsorship opportunities.",
  },
  {
    q: "Is parking available?",
    a: "Yes. Paid parking facilities are available at the venue for exhibitors and visitors.",
  },
  {
    q: "Need immediate assistance?",
    a: "Call our support team or send us an email. We usually respond within 24 hours.",
  },
];

export default function ContactFAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="mt-24 border-t border-[#D6AD55]/20 pt-20 md:pt-24">

      {/* Heading */}
      <div className="mx-auto mb-14 max-w-2xl text-center">

        <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[4px] text-[#E8B84B]">
          <span className="h-px w-9 bg-[#D6AD55]" />
          Need Help?
          <span className="h-px w-9 bg-[#D6AD55]" />
        </span>

        <h2 className="font-['Playfair_Display',serif] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
          Frequently Asked{" "}
          <span className="text-[#E8B84B]">Questions</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
          Find answers to common questions about registration, exhibition,
          sponsorship and attending ETES 2026.
        </p>

        <div className="mx-auto mt-7 h-[3px] w-16 rounded-full bg-[#D6AD55]" />
      </div>

      {/* FAQ Grid */}
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">

        {faqs.map((item, i) => {
          const isOpen = activeIndex === i;

          return (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                isOpen
                  ? "border-[#E8B84B] bg-[#294B62] shadow-[0_12px_30px_-18px_rgba(232,184,75,0.3)]"
                  : "border-[#D6AD55]/30 bg-[#23445B] hover:border-[#D6AD55]/75 hover:bg-[#294B62]"
              }`}
            >

              {/* Question */}
              <button
                type="button"
                onClick={() => setActiveIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
              >
                <div className="flex items-center gap-4">

                  {/* Question Icon */}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isOpen
                        ? "border-[#E8B84B] bg-[#E8B84B] text-[#1C364B]"
                        : "border-[#D6AD55]/50 bg-[#1C364B] text-[#E8B84B]"
                    }`}
                  >
                    <HelpCircle size={20} />
                  </div>

                  <h3
                    className={`text-base font-semibold leading-6 transition-colors sm:text-lg ${
                      isOpen
                        ? "text-[#F3D488]"
                        : "text-white group-hover:text-[#F3D488]"
                    }`}
                  >
                    {item.q}
                  </h3>
                </div>

                {/* Plus Icon */}
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-[#E8B84B] bg-[#E8B84B] text-[#1C364B]"
                      : "border-[#D6AD55]/40 text-[#E8B84B]"
                  }`}
                >
                  <Plus size={17} />
                </div>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mx-6 border-t border-[#D6AD55]/25" />

                    <p className="px-6 pb-6 pt-4 pl-[4.75rem] text-sm leading-7 text-white/75 sm:text-base">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}

      </div>

      {/* Bottom Support Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-12 flex max-w-5xl flex-col items-center justify-between gap-6 rounded-2xl border border-[#D6AD55]/35 bg-[#172F42] px-6 py-7 sm:flex-row sm:px-9"
      >

        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6AD55]/40 bg-[#23445B] text-[#E8B84B]">
              <HelpCircle size={19} />
            </div>

            <h3 className="text-lg font-bold text-white sm:text-xl">
              Still have questions?
            </h3>
          </div>

          <p className="mt-3 text-sm text-white/60 sm:ml-[3.25rem]">
            Our team is always ready to help you.
          </p>
        </div>

        <a
          href="mailto:info@etesevent.com"
          className="group inline-flex items-center justify-center gap-3 rounded-xl border border-[#D6AD55] bg-[#E8B84B] px-7 py-3.5 text-sm font-bold text-[#1C364B] transition-all duration-300 hover:border-[#F3D488] hover:bg-[#F3D488]"
        >
          Contact Support
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>

      </motion.div>

    </section>
  );
}
