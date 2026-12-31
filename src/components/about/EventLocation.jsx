// import { motion, MotionConfig } from "framer-motion";

// const address = "SCOPE Complex, Lodhi Road, Institutional Area, Lodi Colony, New Delhi – 110003";
// const query = encodeURIComponent("SCOPE Complex, Lodhi Road, New Delhi 110003");

// const details = [
//   {
//     label: "Venue",
//     value: address,
//     icon: "M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
//   },
//   {
//     label: "Date",
//     value: "23 September 2026",
//     icon: "M8 3v4m8-4v4M4 10h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z",
//   },
// ];

// const group = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
// };

// const rise = {
//   hidden: { opacity: 0, y: 28 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// const fromRight = {
//   hidden: { opacity: 0, x: 60 },
//   visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
// };

// export default function EventLocation() {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="overflow-hidden bg-white px-4 py-16 sm:px-6 md:py-24">
//         <motion.div
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           variants={group}
//           className="mx-auto grid max-w-7xl gap-4 rounded-[2rem] bg-[#1C364B] p-4 shadow-[0_30px_70px_-30px_rgba(28,54,75,0.7)] lg:grid-cols-2"
//         >
//           {/* Details */}
//           <motion.div variants={group} className="flex flex-col justify-center p-3 sm:p-6 lg:p-10">
//             <motion.p
//               variants={rise}
//               role="heading"
//               aria-level={2}
//               className="font-['Playfair_Display',serif] text-4xl font-bold text-white md:text-5xl"
//             >
//               Event Location
//             </motion.p>
//             <motion.div variants={rise} className="mt-5 h-[3px] w-16 rounded-full bg-[#D6AD55]" />

//             <ul className="mt-9 space-y-4">
//               {details.map((item) => (
//                 <motion.li
//                   key={item.label}
//                   variants={rise}
//                   className="group flex gap-4 border-b border-white/15 pb-4"
//                 >
//                   <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D6AD55] text-[#1C364B] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
//                     <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//                       <path d={item.icon} />
//                     </svg>
//                   </span>
//                   <div>
//                     <p className="text-sm font-bold text-[#E8B84B]">{item.label}</p>
//                     <p className="mt-1 leading-relaxed text-white">{item.value}</p>
//                   </div>
//                 </motion.li>
//               ))}
//             </ul>

//             <motion.div variants={rise}>
//               <a
//                 href={`https://www.google.com/maps/search/?api=1&query=${query}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-8 inline-flex w-full justify-center rounded-full bg-[#D6AD55] px-8 py-3.5 font-bold text-[#1C364B] transition duration-300 hover:-translate-y-1 hover:bg-[#E8B84B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
//               >
//                 View on Google Maps
//               </a>
//             </motion.div>
//           </motion.div>

//           {/* Map */}
//           <motion.div variants={fromRight} className="h-80 overflow-hidden rounded-3xl bg-white sm:h-96 lg:h-auto lg:min-h-[30rem]">
//             <iframe
//               title="Map showing SCOPE Complex, New Delhi"
//               src={`https://www.google.com/maps?q=${query}&output=embed`}
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               allowFullScreen
//               className="h-full w-full border-0"
//             />
//           </motion.div>
//         </motion.div>
//       </section>
//     </MotionConfig>
//   );
// }

import { motion, MotionConfig } from "framer-motion";
import { Link } from "react-router-dom";

// Announce hone par yahan bharein, jaise venue: "Hall name, City"
const event = {
  venue: "",
  date: "",
};

const query = encodeURIComponent(event.venue);

const details = [
  {
    label: "Venue",
    value: event.venue || "Coming soon",
    icon: "M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  },
  {
    label: "Date",
    value: event.date || "Coming soon",
    icon: "M8 3v4m8-4v4M4 10h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z",
  },
];

const rise = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function EventLocation() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
        className="relative isolate overflow-hidden bg-[#1C364B] px-4 py-20 text-center sm:px-6 md:py-28"
      >
        {/* Soft location rings, slowly breathing */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {[180, 300, 420].map((size, i) => (
            <motion.div
              key={size}
              style={{ width: size, height: size, x: "-50%", y: "-50%" }}
              animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 5, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-28 rounded-full border border-[#D6AD55]/15 md:top-36"
            />
          ))}
        </div>

        {/* Pin with radar pulse */}
        <motion.div variants={rise} className="relative mx-auto flex h-16 w-16 items-center justify-center">
          {[0, 1, 2].map((ring) => (
            <motion.span
              key={ring}
              aria-hidden="true"
              animate={{ scale: [0.9, 2], opacity: [0.5, 0] }}
              transition={{ duration: 3, delay: ring, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border border-[#D6AD55] motion-reduce:hidden"
            />
          ))}
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#D6AD55] text-[#1C364B] shadow-[0_0_28px_rgba(232,184,75,0.4)]"
          >
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
              <path d={details[0].icon} />
            </svg>
          </motion.span>
        </motion.div>

        <motion.p variants={rise} role="heading" aria-level={2} className="mt-7 font-['Playfair_Display',serif] text-4xl font-bold text-white md:text-5xl">
          Event Location
        </motion.p>
        <motion.p variants={rise} className="mx-auto mt-4 max-w-md text-white/70">
          Our next venue and date will be revealed soon. Stay tuned.
        </motion.p>

        <div className="mx-auto mt-10 grid max-w-2xl gap-5 sm:grid-cols-2">
          {details.map((item) => (
            <motion.div key={item.label} variants={rise} className="flex">
              <div className="group flex w-full items-center gap-4 rounded-2xl border border-[#D6AD55]/50 bg-[#24425A] p-5 text-left shadow-[0_20px_40px_-22px_rgba(0,0,0,0.7)] transition duration-300 hover:-translate-y-1 hover:border-[#E8B84B]">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#D6AD55] text-[#1C364B] transition-transform duration-300 group-hover:-rotate-6">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                </span>
                <div>
                  <p className="text-sm text-[#E8B84B]">{item.label}</p>
                  <p className="mt-0.5 text-xl font-bold text-white">{item.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {!event.venue && (
          <motion.div variants={rise}>
            <Link
              to="/contact"
              className="mt-10 inline-block rounded-full bg-[#D6AD55] px-8 py-3 text-sm font-bold text-[#1C364B] transition duration-300 hover:-translate-y-1 hover:bg-[#E8B84B]"
            >
              Get event updates
            </Link>
          </motion.div>
        )}

        {event.venue && (
          <motion.div variants={rise} className="relative mx-auto mt-8 max-w-4xl">
            <div className="h-72 overflow-hidden rounded-2xl border border-[#D6AD55]/50 bg-white">
              <iframe
                title={`Map showing ${event.venue}`}
                src={`https://www.google.com/maps?q=${query}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-[#D6AD55] px-6 py-2.5 text-sm font-bold text-[#1C364B] transition hover:-translate-y-1 hover:bg-[#E8B84B]"
            >
              Get directions
            </a>
          </motion.div>
        )}
      </motion.section>
    </MotionConfig>
  );
}