import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  { question: "Who can attend ETES 2027?", answer: "ETES 2027 welcomes manufacturers, EPC companies, consultants, engineers, distributors, investors, government officials, startups, students, exhibitors and industry professionals." },
  { question: "How do I register for ETES 2027?", answer: "Click on the Register Now button, select your registration category (Visitor, Delegate or Speaker), complete the form and submit your registration." },
  { question: "How can I book an exhibition stall?", answer: "Visit the Exhibitor section or contact our sales team to reserve your preferred stall before all spaces are booked." },
  { question: "Will I receive an Event Pass?", answer: "Yes. After successful registration and payment (if applicable), your digital Event Pass will be generated automatically." },
  { question: "Is parking available at the venue?", answer: "Yes. Dedicated parking will be available for exhibitors, delegates and visitors." },
  { question: "Can I become a sponsor?", answer: "Absolutely. ETES offers multiple sponsorship opportunities including Title Sponsor, Gold Sponsor, Silver Sponsor, Media Partner and more." },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-[#1C364B] px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Heading */}
        <div className="text-center lg:sticky lg:top-28 lg:self-start lg:text-left">
          <p className="text-sm font-semibold text-[#E8B84B]">FAQ</p>
          <p className="mt-3 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Frequently Asked Questions
          </p>
          <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-[#E8B84B] lg:mx-0" />
          <p className="mt-5 text-base leading-7 text-slate-300">
            Find answers to the most common questions about ETES 2027.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#E8B84B] px-7 py-3.5 text-sm font-bold text-[#1C364B] transition-colors hover:bg-white"
          >
            Contact us <ArrowRight size={17} />
          </Link>
        </div>

        {/* Questions */}
        <div className="space-y-3">
          {faqs.map(({ question, answer }, i) => {
            const active = open === i;

            return (
              <motion.div
                key={question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <div
                  className={`rounded-2xl border transition-colors duration-300 ${
                    active ? "border-[#E8B84B] bg-white" : "border-[#E8B84B]/50 hover:border-[#E8B84B]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(active ? null : i)}
                    aria-expanded={active}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className={`text-base font-semibold sm:text-lg ${active ? "text-[#1C364B]" : "text-white"}`}>
                      {question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        active ? "rotate-45 bg-[#E8B84B] text-[#1C364B]" : "border border-[#E8B84B] text-[#E8B84B]"
                      }`}
                    >
                      <Plus size={19} />
                    </span>
                  </button>

                  {/* smooth open and close */}
                  <div className={`grid transition-all duration-500 ${active ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 text-sm leading-7 text-slate-600 sm:px-6 sm:text-base sm:leading-8">
                        {answer}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}