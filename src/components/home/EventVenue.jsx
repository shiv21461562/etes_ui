// "use client";

// import { MapPin, Calendar, Navigation } from "lucide-react";
// import { motion } from "framer-motion";
// import venueImg from "../../assets/vanue/bg.png";

// export default function Venue() {
//   return (
//     <section className="py-16 bg-white overflow-hidden">
//       <div className="container mx-auto px-4 lg:px-8">
//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="text-center mb-12"
//         >
//           <span className="inline-flex px-4 py-2 rounded-full bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-widest">
//             Event Venue
//           </span>

//           <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
//             Join Us At The Venue
//           </h2>

//           <p className="mt-4 max-w-2xl mx-auto text-slate-600">
//             Experience world-class networking, exhibitions and sustainability
//             discussions at India's premier event destination.
//           </p>
//         </motion.div>

//         {/* Venue Card */}
//         <motion.div
//           initial={{ opacity: 0, y: 70 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="
//             overflow-hidden
//             rounded-[32px]
//             border
//             border-slate-200
//             bg-white
//             hover:border-orange-400
//             hover:shadow-2xl
//             transition-all
//             duration-500
//           "
//         >
//           <div className="grid lg:grid-cols-2">
//             {/* Image */}
//           {/* Image */}
// <div className="relative h-[300px] lg:h-[320px] overflow-hidden">
// <img
//   src={venueImg}
//   alt="Scope Complex"
//   className="w-full h-full object-cover transition duration-700 hover:scale-110"
// />

//   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

//   <div className="absolute bottom-6 left-6 z-10">
//     <span className="inline-block bg-orange-500 px-4 py-2 rounded-full text-sm font-semibold text-white">
//       ETES INDIA 2026
//     </span>

//     <h3 className="mt-3 text-4xl font-bold text-[#D4AF37] drop-shadow-lg">
//       Scope Complex
//     </h3>

//     <p className="text-lg text-white font-medium">
//       New Delhi
//     </p>
//   </div>
// </div>

//             {/* Content */}
//             <div className="p-8 lg:p-10 flex flex-col justify-center">
//               <h3 className="text-2xl md:text-3xl font-bold text-[#0B3A63]">
//                 Scope Complex, New Delhi
//               </h3>

//               <p className="mt-4 text-slate-600 leading-7">
//                 One of India's leading conference and exhibition venues,
//                 bringing together global leaders, innovators and sustainability
//                 experts under one roof.
//               </p>

//               <div className="mt-6 space-y-4">
//                 <div className="flex items-center gap-4">
//                   <div className="h-11 w-11 rounded-xl bg-orange-100 flex items-center justify-center">
//                     <MapPin size={18} className="text-orange-500" />
//                   </div>

//                   <span className="text-slate-700">
//                     SCOPE Complex, Lodhi Road, Institutional Area, Lodi Colony,
//                     New Delhi, Delhi 110003
//                   </span>
//                 </div>

//                 <div className="flex items-center gap-4">
//                   <div className="h-11 w-11 rounded-xl bg-orange-100 flex items-center justify-center">
//                     <Calendar size={18} className="text-orange-500" />
//                   </div>

//                   <span className="text-slate-700">23rd SEP 2026</span>
//                 </div>
//               </div>

//            <a
//   href="https://www.google.com/maps/search/?api=1&query=SCOPE+Complex,+Lodhi+Road,+Institutional+Area,+Lodi+Colony,+New+Delhi,+Delhi+110003"
//   target="_blank"
//   rel="noopener noreferrer"
//   className="
//     mt-8
//     inline-flex
//     items-center
//     gap-2
//     w-fit
//     px-6
//     py-3
//     rounded-full
//     bg-orange-500
//     text-white
//     font-semibold
//     hover:bg-orange-600
//     hover:scale-105
//     transition-all
//     duration-300
//   "
// >
//   Get Directions
//   <Navigation size={18} />
// </a>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Sparkles,
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Venue() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[30px] border border-[#D6AD55]/30 bg-[#1C364B] px-5 py-10 shadow-[0_20px_50px_rgba(28,54,75,0.13)] sm:rounded-[38px] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >

          {/* Background Details */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#E8B84B]/10" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[#E8B84B]/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-64 w-64 rounded-full border border-[#E8B84B]/10" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative z-10"
          >

            {/* Top Label */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E8B84B]/40 bg-[#E8B84B]/10 px-5 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[#F3D488] sm:text-xs">
                <MapPin size={13} />
                ETES INDIA · EVENT VENUE
              </span>
            </motion.div>

            {/* Inner Card */}
            <motion.div
              variants={itemVariants}
              className="relative mx-auto mt-7 max-w-3xl overflow-hidden rounded-[24px] border border-[#E8B84B]/35 bg-[#23445B] px-5 py-7 text-center shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:border-[#E8B84B]/65 sm:mt-8 sm:rounded-[28px] sm:px-9 sm:py-8 lg:px-12 lg:py-9"
            >

              {/* Top Accent */}
              <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b-full bg-[#E8B84B]" />

              <motion.p
                variants={itemVariants}
                className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#F3D488] sm:text-xs"
              >
                Official Announcement
              </motion.p>

              {/* Heading */}
              <motion.p
                variants={itemVariants}
                className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl"
              >
                COMING{" "}
                <span className="text-[#E8B84B]">SOON.</span>
              </motion.p>

              {/* Divider */}
              <motion.div
                variants={itemVariants}
                className="mx-auto mt-4 h-[3px] w-14 rounded-full bg-[#E8B84B]"
              />

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/65 sm:text-[15px]"
              >
                The next event details are currently in the works.
                Stay connected as we prepare to reveal what's next.
              </motion.p>

              {/* Event Information */}
              <motion.div
                variants={containerVariants}
                className="mx-auto mt-6 grid max-w-lg gap-3 sm:grid-cols-2"
              >

                {/* Date */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="group flex items-center gap-3 rounded-[18px] border border-[#D6AD55]/20 bg-[#1C364B] px-4 py-3 text-left transition-colors duration-300 hover:border-[#E8B84B]/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E8B84B]/20 bg-[#E8B84B]/10 text-[#E8B84B] transition-all duration-300 group-hover:bg-[#E8B84B] group-hover:text-[#1C364B]">
                    <CalendarDays size={19} strokeWidth={1.7} />
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-white/45">
                      Event Date
                    </p>
                    <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                      To Be Announced
                    </p>
                  </div>
                </motion.div>

                {/* Venue */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="group flex items-center gap-3 rounded-[18px] border border-[#D6AD55]/20 bg-[#1C364B] px-4 py-3 text-left transition-colors duration-300 hover:border-[#E8B84B]/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E8B84B]/20 bg-[#E8B84B]/10 text-[#E8B84B] transition-all duration-300 group-hover:bg-[#E8B84B] group-hover:text-[#1C364B]">
                    <MapPin size={19} strokeWidth={1.7} />
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-white/45">
                      Event Venue
                    </p>
                    <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                      To Be Announced
                    </p>
                  </div>
                </motion.div>

              </motion.div>
            </motion.div>

            {/* Bottom Message */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center justify-center gap-2 text-center"
            >
             

              <p className="text-xs font-medium tracking-wide text-white/65 sm:text-sm">
                Something exciting is on the horizon. Stay tuned!
              </p>
            </motion.div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}