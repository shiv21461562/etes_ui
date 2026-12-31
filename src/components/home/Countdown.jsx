// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { CalendarDays, Clock, MapPin, Ticket } from "lucide-react";
// import { Link } from "react-router-dom";

// export default function Countdown() {
//   // Event date: September 23, 2026
//   const eventDate = new Date("2026-09-23T09:00:00");

//   const calculateTimeLeft = () => {
//     const difference = eventDate - new Date();

//     if (difference <= 0) {
//       return {
//         days: 0,
//         hours: 0,
//         minutes: 0,
//         seconds: 0,
//       };
//     }

//     return {
//       days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//       hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//       minutes: Math.floor((difference / (1000 * 60)) % 60),
//       seconds: Math.floor((difference / 1000) % 60),
//     };
//   };

//   const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(calculateTimeLeft());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const items = [
//     { label: "Days", value: timeLeft.days },
//     { label: "Hours", value: timeLeft.hours },
//     { label: "Minutes", value: timeLeft.minutes },
//     { label: "Seconds", value: timeLeft.seconds },
//   ];

//   return (
//     <section className="bg-[#081321] py-24">
//       <div className="max-w-7xl mx-auto px-6">

//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: .8 }}
//           className="text-center"
//         >
//           <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C548]/30 bg-[#F3C548]/10 px-6 py-2.5 text-[#F3C548] text-sm font-semibold">
//             <CalendarDays size={18} />
//             COUNTDOWN TO ETES 2026
//           </div>

//           <h2 className="mt-6 text-4xl md:text-6xl font-bold text-white leading-tight">
//             September 23, 2026
//           </h2>

//           <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">
//             India's biggest Electrical & Energy Technology Exhibition is coming soon!
//           </p>

//           <div className="flex flex-wrap justify-center gap-4 mt-6">
//             <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
//               <MapPin size={16} className="text-[#F3C548]" />
//               <span className="text-gray-300 text-sm">Scope Complex, New Delhi</span>
//             </div>
//           </div>
//         </motion.div>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">

//           {items.map((item, index) => (
//             <motion.div
//               key={item.label}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: .5, delay: index * 0.1 }}
//               whileHover={{ y: -8 }}
//               className="rounded-3xl border border-[#F3C548]/20 bg-white/5 backdrop-blur-xl p-8 text-center shadow-xl"
//             >
//               <h3 className="text-5xl md:text-6xl font-bold text-[#F3C548] font-mono">
//                 {String(item.value).padStart(2, "0")}
//               </h3>

//               <p className="mt-3 uppercase tracking-[0.2em] text-gray-400 text-xs font-semibold">
//                 {item.label}
//               </p>
//             </motion.div>
//           ))}

//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ delay: .4, duration: .6 }}
//           className="text-center mt-14"
//         >
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//             <Link
//               to="/register"
//               className="inline-flex items-center gap-2 rounded-xl bg-[#F3C548] px-10 py-4 text-black font-semibold transition hover:scale-105 hover:bg-yellow-400"
//             >
//               <Ticket size={20} />
//               Register Now
//             </Link>
            
//             <Link
//               to="/Sponsorship"
//               className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-8 py-4 text-white font-semibold transition hover:bg-white/10 hover:scale-105"
//             >
//               Book Exhibition Stall
//             </Link>
//           </div>

//           <p className="mt-6 text-gray-500 text-sm">
//             Limited spots available. Register before it's too late!
//           </p>
//         </motion.div>

//       </div>
//     </section>
//   );
// }



import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Sparkles,
  ArrowUpRight,
  Ticket,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Countdown() {
  return (
    <section className="relative overflow-hidden bg-[#081321] py-20 sm:py-24 lg:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#F3C548]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F3C548]/25 bg-[#F3C548]/[0.08] px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3C548]">
            <Sparkles size={15} />
            ETES INDIA
          </span>

          <h2 className="mt-7 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            The Next Chapter
            <span className="block mt-2 text-[#F3C548]">
              Is Coming Soon.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            A new edition of India's Electrical & Energy Technology
            Exhibition is on the horizon. Get ready for fresh
            opportunities, meaningful connections and the future
            of energy innovation.
          </p>
        </motion.div>

        {/* Coming Soon Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-[28px] border border-white/[0.10] bg-gradient-to-br from-[#12253A] via-[#102136] to-[#0B1929] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.3)] sm:mt-16 sm:rounded-[36px] sm:p-12 lg:p-16"
        >
          {/* Decorative Circles */}
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#F3C548]/10" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[#F3C548]/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#F3C548]/[0.04] blur-3xl" />

          <div className="relative z-10 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F3C548]/20 bg-[#F3C548]/10 text-[#F3C548]">
              <CalendarDays size={27} strokeWidth={1.6} />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#F3C548]">
              Something Exciting Is Ahead
            </p>

            <h3 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
              COMING
              <span className="text-[#F3C548]"> SOON.</span>
            </h3>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              The next ETES India edition is taking shape.
              Our upcoming event dates, venue and programme
              will be announced soon.
            </p>

            {/* Announcement Status */}
            <div className="mx-auto mt-9 flex max-w-md flex-col justify-center gap-3 border-t border-white/10 pt-7 sm:flex-row sm:gap-8">

              <div className="flex items-center justify-center gap-2 text-sm text-slate-300">
                <CalendarDays size={17} className="text-[#F3C548]" />
                <span>Dates To Be Announced</span>
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-slate-300">
                <MapPin size={17} className="text-[#F3C548]" />
                <span>Venue To Be Announced</span>
              </div>

            </div>

            {/* CTA */}
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#F3C548] px-8 py-4 text-sm font-bold text-[#081321] shadow-[0_8px_25px_rgba(243,197,72,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                <Ticket size={18} />
                Stay Connected
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/Sponsorship"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#F3C548]/50 hover:bg-white/5"
              >
                Explore Opportunities
                <ArrowUpRight size={17} className="text-[#F3C548]" />
              </Link>

            </div>

            <p className="mt-7 text-xs tracking-wide text-slate-500">
              Stay tuned. Something remarkable is on its way.
            </p>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
