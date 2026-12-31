import { motion, MotionConfig } from "framer-motion";
import { MapPin, Clock, Mail } from "lucide-react";

// Venue announce hone par yahan bharein, jaise "Hall name, City"
const venue = "";

const details = [
  { icon: MapPin, label: "Venue", value: venue || "Coming soon" },
  { icon: Clock, label: "Event timing", value: "9:00 AM – 5:00 PM" },
  { icon: Mail, label: "Email", value: "info@etesevent.com", href: "mailto:info@etesevent.com" },
];

const ease = [0.22, 1, 0.36, 1];
const group = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const rise = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const card =
  "rounded-3xl border border-[#D6AD55]/45 border-b-4 border-b-[#D6AD55] bg-[#1C364B] shadow-[0_24px_50px_-25px_rgba(28,54,75,0.65)]";

export default function ContactLocation() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={group}
        className="mt-16 bg-white py-14 shadow-[0_0_0_100vmax_#ffffff] [clip-path:inset(0_-100vmax)]"
      >
        <motion.div variants={rise} className="text-center">
          <p role="heading" aria-level={2} className="font-['Playfair_Display',serif] text-3xl font-bold text-[#1C364B] md:text-4xl">
            Location Details
          </p>
          <div className="mx-auto mt-4 h-[3px] w-16 rounded-full bg-[#D6AD55]" />
          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
            We look forward to welcoming exhibitors, delegates, sponsors and
            industry leaders from across the country.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Details card */}
          <motion.div variants={rise} className={`${card} flex flex-col justify-center p-6 sm:p-8`}>
            <ul className="divide-y divide-white/15">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="group flex items-center gap-4 py-5 first:pt-0 last:pb-0">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D6AD55] text-[#1C364B] transition-transform duration-500 group-hover:scale-110">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-[#E8B84B]">{label}</p>
                    {href ? (
                      <a href={href} className="break-all text-lg font-bold text-white hover:text-[#E8B84B]">
                        {value}
                      </a>
                    ) : (
                      <p className="text-lg font-bold text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Map card */}
          <motion.div variants={rise} className={`${card} p-3`}>
            {venue ? (
              <iframe
                title={`Map showing ${venue}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(venue)}&z=14&output=embed`}
                loading="lazy"
                className="h-80 w-full rounded-2xl border-0 bg-white lg:h-full lg:min-h-[22rem]"
              />
            ) : (
              <div className="flex h-full min-h-[18rem] flex-col items-center justify-center gap-4 p-6 text-center">
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D6AD55] text-[#1C364B] shadow-[0_0_28px_rgba(232,184,75,0.4)]"
                >
                  <MapPin size={30} />
                </motion.span>
                <p className="text-2xl font-bold text-white">Coming soon</p>
                <p className="text-white/70">Venue map will appear here once announced.</p>
              </div>
            )}
          </motion.div>
        </div>
      </motion.section>
    </MotionConfig>
  );
}