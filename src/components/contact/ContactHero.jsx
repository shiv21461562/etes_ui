
import { motion, MotionConfig } from "framer-motion";
import { Mail, MessageCircle, Phone } from "lucide-react";

const contacts = [
  {
    title: "Inquiry",
    name: "Neha Chauhan",
    role: "Head of Marketing & ETES Head",
    email: "neha@electricalmirror.net",
    phone: "+91 7428 693 331",
  },
  {
    title: "Stall booking & sponsorship",
    name: "Hemant",
    role: "Manager – Sales & Marketing",
    email: "hemant@electricalmirror.net",
    phone: "+91 9999395282",
  },
];

const ease = [0.22, 1, 0.36, 1];

const group = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const rise = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease },
  },
};

const card =
  "rounded-2xl border border-[#D6AD55]/45 border-b-4 border-b-[#D6AD55] bg-[#1C364B] p-5 shadow-[0_18px_40px_-22px_rgba(28,54,75,0.6)] transition duration-500 ease-out hover:-translate-y-1 hover:border-[#E8B84B] motion-reduce:transition-none";

const link =
  "flex items-center gap-2 text-sm text-white/85 transition-colors hover:text-[#E8B84B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8B84B]";

export default function ContactHero() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        initial="hidden"
        animate="visible"
        variants={group}
        className="rounded-3xl bg-white p-6 sm:p-8"
      >
        <motion.p
          variants={rise}
          className="flex items-center gap-3 text-sm font-bold text-[#A97A1C] before:h-[3px] before:w-10 before:rounded-full before:bg-[#D6AD55] before:content-['']"
        >
          Contact us
        </motion.p>

        <motion.p
          variants={rise}
          role="heading"
          aria-level={1}
          className="mt-4 font-['Playfair_Display',serif] text-3xl font-bold leading-tight text-[#1C364B] md:text-4xl"
        >
          Contact ETES Event Team
        </motion.p>

        <motion.p
          variants={rise}
          className="mt-4 max-w-xl leading-7 text-gray-600"
        >
          Get in touch with us for inquiries regarding ETES 2026, registration,
          sponsorship opportunities, media partnerships, exhibition bookings or
          any other questions. Our team will get back to you as soon as possible.
        </motion.p>

        {/* WhatsApp */}
        <motion.div variants={rise} className="mt-8">
          <a
            href="https://wa.me/919873168426"
            target="_blank"
            rel="noopener noreferrer"
            className={`${card} flex items-center gap-4`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
              <MessageCircle size={24} aria-hidden="true" />
            </span>

            <span>
              <span className="block text-sm text-[#E8B84B]">
                WhatsApp support
              </span>
              <span className="block text-lg font-bold text-white">
                +91 98731 68426
              </span>
            </span>
          </a>
        </motion.div>

        {/* Contact Persons */}
        <div className="mt-4 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))]">
          {contacts.map((person) => (
            <motion.div key={person.email} variants={rise} className="flex">
              <div className={`${card} w-full`}>
                <p className="text-xs font-semibold text-[#E8B84B]">
                  {person.title}
                </p>

                <p className="mt-2 text-lg font-bold text-white">
                  {person.name}
                </p>

                <p className="text-sm text-white/65">
                  {person.role}
                </p>

                <div className="mt-4 space-y-2 border-t border-white/15 pt-4">
                  <a
                    href={`mailto:${person.email}`}
                    className={`${link} break-all`}
                  >
                    <Mail
                      size={16}
                      className="shrink-0 text-[#E8B84B]"
                      aria-hidden="true"
                    />
                    {person.email}
                  </a>

                  <a
                    href={`tel:${person.phone.replace(/\s/g, "")}`}
                    className={link}
                  >
                    <Phone
                      size={16}
                      className="shrink-0 text-[#E8B84B]"
                      aria-hidden="true"
                    />
                    {person.phone}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </MotionConfig>
  );
}
