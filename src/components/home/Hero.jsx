// import React from "react";
// import { Calendar, MapPin, Users } from "lucide-react";
// import heroImage from "../../assets/heroBG5.png";
// import { Link } from "react-router-dom";

// export default function Home() {
//   return (
//     <div
//       style={{
//         background: "#0a0c12",
//         color: "#f5f4f0",
//         fontFamily: "'Jost','Segoe UI',sans-serif",
//       }}
//     >
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Jost:wght@300;400;500;600&display=swap');
//         .etes-root * { box-sizing: border-box; }

//         .etes-btn-gold{
//           display:inline-flex;align-items:center;gap:10px;background:linear-gradient(90deg,#c9962f,#e8b84b);
//           color:#1a1305;font-weight:700;padding:15px 34px;border-radius:999px;letter-spacing:.06em;
//           font-size:.82rem;text-transform:uppercase;border:none;cursor:pointer;
//           box-shadow:0 8px 24px rgba(201,150,47,.35);
//           transition:transform .25s ease, box-shadow .25s ease;
//         }
//         .etes-btn-gold:hover{ transform:translateY(-2px); box-shadow:0 12px 30px rgba(201,150,47,.45); }

//         /* ---------- HERO ---------- */
//         .etes-hero{
//           position: relative;
//           min-height: 100vh;
//           min-height: 100dvh;
//           width: 100%;
//           display: flex;
//           align-items: center;
//           overflow: hidden;
//           padding: 110px 6vw 60px;
//         }
//         .etes-hero-img{
//           position: absolute;
//           inset: 0;
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           object-position: center 30%;
//           z-index: 0;
//         }
//         .etes-hero-overlay{
//           position: absolute;
//           inset: 0;
//           z-index: 1;
//           pointer-events: none;
//           background:
//             linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.48) 42%, rgba(0,0,0,0.15) 65%, rgba(0,0,0,0.05) 100%),
//             linear-gradient(0deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 30%);
//         }
//         .etes-hero-inner{
//           position: relative;
//           z-index: 2;
//           width: 100%;
//         }
//         .etes-hero-content{ max-width: 620px; }

//         .etes-eyebrow{
//           display:flex;align-items:center;gap:12px;
//           color:#f3d488;letter-spacing:.28em;font-size:.7rem;text-transform:uppercase;
//           margin-bottom:18px;
//         }
//         .etes-eyebrow::before{ content:'';width:30px;height:1px;background:#c9962f;flex-shrink:0; }

//         .etes-tagline{
//           color:#f3d488;
//           letter-spacing:.14em;
//           font-size:1.05rem;
//           margin-top:20px;
//           text-shadow:0 2px 18px rgba(0,0,0,.75);
//         }

//         .etes-cta-row{ 
//           display:flex; 
//           gap:14px; 
//           margin-top:32px; 
//           flex-wrap:wrap;
//           justify-content: flex-start;
//         }

//         /* ---- Small stat cards, sit below the CTA buttons ---- */
//         .etes-stat-cards{
//           display:flex; 
//           flex-direction:row; 
//           gap:10px; 
//           flex-wrap:wrap; 
//           margin-top:26px;
//           justify-content: flex-start;
//         }
//         .etes-stat-card{
//           display:flex;align-items:center;gap:8px;
//           background:rgba(10,12,18,0.6);
//           border:1px solid rgba(232,184,75,0.35);
//           border-radius:16px;
//           padding:8px 12px;
//           backdrop-filter:blur(10px);
//           -webkit-backdrop-filter:blur(10px);
//           transition:transform .3s ease, border-color .3s ease, background .3s ease;
//         }
//         .etes-stat-card:hover{
//           transform:translateY(-3px);
//           border-color:#e8b84b;
//           background:rgba(10,12,18,0.8);
//         }
//         .etes-stat-card .ic{
//           width:20px;height:20px;border-radius:50%;flex-shrink:0;
//           border:1px solid #c9962f;
//           display:flex;align-items:center;justify-content:center;
//           color:#e8b84b;background:rgba(0,0,0,0.4);
//         }
//         .etes-stat-card .txt b{
//           display:block;color:#f3d488;font-size:.68rem;font-weight:600;letter-spacing:.01em;line-height:1.2;
//         }
//         .etes-stat-card .txt span{
//           color:#c7c9d1;font-size:.6rem;letter-spacing:.02em;
//         }

//         @media(max-width:600px){
//           .etes-hero{
//             min-height: auto;  /* ← FIX: removes extra white space */
//             padding: 100px 6vw 30px;  /* ← reduced bottom padding */
//           }
//           .etes-hero-img{ object-position: 70% 18%; }
//           .etes-hero-overlay{
//             background:
//               linear-gradient(180deg, rgba(4,5,9,0.72) 0%, rgba(4,5,9,0.58) 40%, rgba(4,5,9,0.88) 100%),
//               linear-gradient(100deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 65%);
//           }
//           .etes-hero-content{ max-width: 100%; }
//           .etes-eyebrow{ font-size:.6rem; gap:8px; letter-spacing:.2em; margin-bottom:14px; }
//           .etes-eyebrow::before{ width:20px; }

//           .etes-tagline{ font-size:.85rem; letter-spacing:.1em; margin-top:16px; }

//           .etes-cta-row{ 
//             width:100%; 
//             margin-top:22px;
//             justify-content: center !important;
//           }
//           .etes-cta-row a{
//             justify-content:center;
//             text-align:center;
//             padding:10px 22px;
//             font-size:.72rem;
//           }

//           .etes-stat-cards{ 
//             gap:6px; 
//             margin-top:20px;
//             justify-content: center !important;
//             flex-wrap: nowrap !important;
//           }
//           .etes-stat-card{
//             flex: 0 1 auto;
//             padding: 6px 10px;
//             min-width: 0;
//           }
//           .etes-stat-card .txt b{
//             font-size: 0.55rem;
//           }
//           .etes-stat-card .txt span{
//             font-size: 0.5rem;
//           }
//           .etes-stat-card .ic{
//             width: 16px;
//             height: 16px;
//           }
//           .etes-stat-card .ic svg{
//             width: 12px;
//             height: 12px;
//           }
//         }
//       `}</style>

//       <div className="etes-root">
//         {/* HERO */}
//         <section className="etes-hero">
//           <img src={heroImage} alt="ETES 2026" className="etes-hero-img" />
//           <div className="etes-hero-overlay" />

//           <div className="etes-hero-inner">
//             {/* text content */}
//             <div className="etes-hero-content">
//               <div className="etes-eyebrow">
//                 India&apos;s Premier Energy &amp; Technology Event
//               </div>

//               <h1
//                 style={{
//                   fontFamily: "'Playfair Display', Georgia, serif",
//                   fontWeight: 800,
//                   fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
//                   lineHeight: 1.08,
//                   color: "#ffffff",
//                   textShadow: "0 2px 25px rgba(0,0,0,.8)",
//                   margin: 0,
//                 }}
//               >
//                 Where Visionaries Meet, Ideas Ignite,
//                 <span style={{ display: "block", color: "#f3d488" }}>
//                   Innovation Transforms
//                 </span>
//               </h1>

//               <div
//                 className="etes-tagline"
//                 style={{
//                   fontFamily: "'Playfair Display', Georgia, serif",
//                   fontWeight: 900,
//                   fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
//                   color: "#f3d488",
//                   letterSpacing: "0.04em",
//                   textShadow:
//                     "0 1px 0 rgba(255,255,255,.15), 0 2px 6px rgba(0,0,0,.8)",
//                 }}
//               >
//                 Powering the Next Era of Energy!
//               </div>

//               <p
//                 style={{
//                   color: "#d9d9d9",
//                   maxWidth: 460,
//                   marginTop: 16,
//                   fontSize: ".98rem",
//                   lineHeight: 1.6,
//                   textShadow: "0 2px 18px rgba(0,0,0,.85)",
//                 }}
//               >
//                 India&apos;s premier energy and electrical technology conference
//                 uniting policymakers, industry leaders, innovators, utilities,
//                 researchers, and solution providers to drive the next wave of
//                 digitalisation, sustainability, and intelligent power systems.
//               </p>
// <div className="etes-cta-row">
//   <Link to="/register" className="etes-btn-gold">
//     <Calendar size={16} />
//     Register Now
//   </Link>
// </div>

//               {/* 3 small stat cards, below the CTA button */}
//               <div className="etes-stat-cards">
//                 <div className="etes-stat-card">
//                   <div className="ic">
//                     <Calendar size={16} />
//                   </div>
//                   <div className="txt">
//                     <b>23rd SEP 2026</b>
//                     <span>Event Date</span>
//                   </div>
//                 </div>

//                 <div className="etes-stat-card">
//                   <div className="ic">
//                     <MapPin size={16} />
//                   </div>
//                   <div className="txt">
//                     <b>Scope Complex</b>
//                     <span>New Delhi</span>
//                   </div>
//                 </div>

//                 <div className="etes-stat-card">
//                   <div className="ic">
//                     <Users size={16} />
//                   </div>
//                   <div className="txt">
//                     <b>20+</b>
//                     <span>Participants</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }



// import React from "react";
// import { motion } from "framer-motion";
// import {
//   CalendarDays,
//   MapPin,
//   Users,
//   ArrowUpRight,
//   Zap,
//   Sparkles,
//   MoveRight,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// const fadeUp = {
//   hidden: { opacity: 0, y: 25 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, ease: "easeOut" },
//   },
// };

// export default function Home() {
//   return (
//     <section className="relative isolate flex min-h-[720px] items-center overflow-hidden bg-[#081321] px-5 pb-16 pt-28 text-white sm:px-8 lg:min-h-[790px] lg:py-28">

//       {/* Background Gradients */}
//       <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

//         <div className="absolute -bottom-60 -left-40 h-[600px] w-[600px] rounded-full bg-[#16709A]/[0.16] blur-[150px]" />
//         <div className="absolute right-[10%] top-[15%] h-[350px] w-[350px] rounded-full border border-white/[0.04]" />
//         <div className="absolute right-[14%] top-[21%] h-[260px] w-[260px] rounded-full border border-[#F3C548]/[0.07]" />

       
//       </div>

//       <div className="relative mx-auto w-full max-w-7xl">

//         <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">

//           {/* LEFT CONTENT */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: {},
//               visible: {
//                 transition: { staggerChildren: 0.13 },
//               },
//             }}
//             className="relative z-10 max-w-3xl"
//           >

//             {/* Eyebrow */}
//             <motion.div variants={fadeUp}>
//               <span className="inline-flex items-center gap-3 rounded-full border border-[#F3C548]/25 bg-[#F3C548]/[0.08] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[2px] text-[#F3C548] sm:text-xs">
//                 <span className="relative flex h-2 w-2">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F3C548] opacity-50" />
//                   <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F3C548]" />
//                 </span>
//                 India's Premier Energy & Technology Event
//               </span>
//             </motion.div>

//             {/* Heading */}
//             <motion.p
//               variants={fadeUp}
//               className="mt-8  text-[40px] font-bold leading-[1.13] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[60px]"
//             >
//               Where Visionaries
//               <span className="block">Meet, Ideas Ignite,</span>
//               <span className="mt-2 block bg-gradient-to-r from-[#F3C548] via-[#FFE29A] to-[#D6A92D] bg-clip-text text-transparent">
//                 Innovation Transforms.
//               </span>
//             </motion.p>

//             {/* Tagline */}
//             <motion.div
//               variants={fadeUp}
//               className="mt-7 flex items-center gap-3"
//             >
//               <span className="h-px w-10 bg-[#F3C548]" />
//               <p className="text-sm font-semibold tracking-wide text-[#F3D488] sm:text-base">
//                 Powering the Next Era of Energy!
//               </p>
//             </motion.div>

//             {/* Description */}
//             <motion.p
//               variants={fadeUp}
//               className="mt-6 max-w-2xl text-sm leading-8 text-slate-300/80 sm:text-base"
//             >
//               India's premier energy and electrical technology conference
//               uniting policymakers, industry leaders, innovators, utilities,
//               researchers, and solution providers to drive the next wave of
//               digitalisation, sustainability, and intelligent power systems.
//             </motion.p>

//             {/* CTA */}
//             <motion.div
//               variants={fadeUp}
//               className="mt-9 flex flex-wrap items-center gap-4"
//             >
//               <Link
//                 to="/register"
//                 className="group inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#D6A92D] to-[#F3C548] py-3 pl-7 pr-3 text-sm font-bold text-[#081321] shadow-[0_10px_35px_rgba(243,197,72,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(243,197,72,0.3)]"
//               >
//                 Register Now
//                 <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#081321] text-[#F3C548] transition-transform duration-300 group-hover:rotate-45">
//                   <ArrowUpRight size={20} />
//                 </span>
//               </Link>
//             </motion.div>

        



//           </motion.div>

//           {/* RIGHT SIDE - ABSTRACT ENERGY VISUAL */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9, x: 30 }}
//             animate={{ opacity: 1, scale: 1, x: 0 }}
//             transition={{ duration: 1, delay: 0.3 }}
//             className="relative mx-auto hidden h-[470px] w-full max-w-[440px] items-center justify-center lg:flex"
//           >

//             {/* Outer Rings */}
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
//               className="absolute h-[420px] w-[420px] rounded-full border border-[#F3C548]/15"
//             >
//               <span className="absolute left-[48%] top-[-5px] h-3 w-3 rounded-full bg-[#F3C548] shadow-[0_0_20px_#F3C548]" />
//             </motion.div>

//             <motion.div
//               animate={{ rotate: -360 }}
//               transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
//               className="absolute h-[340px] w-[340px] rounded-full border border-dashed border-white/15"
//             />

//             <div className="absolute h-[270px] w-[270px] rounded-full bg-[#F3C548]/10 blur-[65px]" />

//             {/* Main Orb */}
//             <div className="relative flex h-[220px] w-[220px] items-center justify-center rounded-full border border-[#F3C548]/30 bg-gradient-to-br from-[#183D52] via-[#10283D] to-[#081321] shadow-[0_0_90px_rgba(243,197,72,0.10),inset_0_0_50px_rgba(243,197,72,0.06)]">

//               <div className="absolute inset-4 rounded-full border border-white/10" />

//               <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#F3C548] to-[#B98823] shadow-[0_0_55px_rgba(243,197,72,0.25)]">
//                 <Zap size={54} strokeWidth={1.5} className="text-[#081321]" />
//               </div>

             
//             </div>

//             {/* Floating Label */}
//             <motion.div
//               animate={{ y: [0, -9, 0] }}
//               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//               className="absolute -right-1 top-16 rounded-2xl border border-[#F3C548]/20 bg-[#10283D]/90 px-5 py-4 shadow-xl backdrop-blur-xl"
//             >
//               <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
//                 The Future
//               </p>
//               <p className="mt-1 text-sm font-bold text-[#F3C548]">
//                 Starts Here.
//               </p>
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, 9, 0] }}
//               transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
//               className="absolute -bottom-1 left-0 rounded-2xl border border-white/10 bg-[#10283D]/90 px-5 py-4 shadow-xl backdrop-blur-xl"
//             >
//               <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
//                 Connecting
//               </p>
//               <p className="mt-1 text-sm font-bold text-white">
//                 Ideas & Industries
//               </p>
//             </motion.div>

//           </motion.div>

//         </div>

//         {/* Bottom Accent */}
//         <div className="mt-16 flex items-center gap-3 opacity-50">
//           <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F3C548]/50 to-transparent" />
//           <span className="h-1.5 w-1.5 rounded-full bg-[#F3C548]" />
//           <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F3C548]/50 to-transparent" />
//         </div>

//       </div>
//     </section>
//   );
//

import React, { useEffect, useState } from "react";
import {
  motion,
  MotionConfig,
} from "framer-motion";
import {
  ArrowRight,
  Play,
  X,
  Settings,
  Leaf,
  Users,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";

// public/videos ke andar apni video ka asli naam likho
const VIDEO_SRC = "/videos/overview.mp4";

const chips = [
  { icon: Settings, label: "Next-Gen Power Systems" },
  { icon: Leaf, label: "Sustainable Future" },
  { icon: BarChart3, label: "Digital & Smart Energy" },
  { icon: Users, label: "Industry Collaboration" },
];

function Chip({ icon: Icon, label }) {
  return (
    <div className="flex min-h-11 items-center gap-2 rounded-full border border-cyan-300/30 bg-[#0B2540]/85 py-1.5 pl-1.5 pr-3 text-left lg:gap-3 lg:py-2.5 lg:pl-2.5 lg:pr-4 lg:text-sm xl:text-[15px] text-[11px] font-semibold leading-4 text-white shadow-lg backdrop-blur-md sm:text-xs">
      <span className="flex h-7 w-7 lg:h-10 lg:w-10 shrink-0 items-center justify-center rounded-full bg-[#F9C531]/15 text-[#F9C531]">
        <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
      </span>
      {label}
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Home() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (!showVideo) return;
    const onKey = (e) => e.key === "Escape" && setShowVideo(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showVideo]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="hero"
        className="-mt-16 md:-mt-20 relative isolate flex flex-col justify-center lg:min-h-[calc(100svh+5rem)] overflow-hidden bg-[#04162b] px-5 pb-16 pt-28 lg:pt-32 text-white sm:px-8"
      >
        {/* Background image */}
        <img
          src="/Herobg.png"
          alt=""
          className="absolute inset-0 -z-20 hidden h-full w-full object-cover object-right-bottom lg:block"
        />
        {/* Text readable rahe, isliye overlay */}
        <div className="absolute inset-0 -z-10 hidden lg:block lg:bg-gradient-to-r lg:from-[#04162b]/90 lg:via-[#04162b]/40 lg:to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left xl:max-w-2xl"
          >
<motion.span
  variants={fadeUp}
  className="mt-8 sm:mt-0 inline-flex items-center gap-2 rounded-full border border-[#F3C548]/30 bg-[#F3C548]/10 px-3 py-2 text-[8px] font-bold uppercase tracking-[1px] text-[#F3C548] sm:gap-3 sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[1.5px]"
>
  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F3C548] sm:h-2 sm:w-2" />
  India’s Premier Energy &amp; Technology Event
</motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-8 text-[clamp(2rem,9vw,3rem)] font-bold leading-[1.12] tracking-tight lg:text-5xl xl:text-[58px]"
            >
              <span className="block">Where Visionaries</span>
              <span className="block">Meet, Ideas Ignite,</span>
              <span className="block text-[#F9C531]">Innovation Transforms.</span>
            </motion.h1>

            <motion.div variants={fadeUp} className="mt-6 flex items-center justify-center gap-4 lg:justify-start">
              <span className="h-0.5 w-12 bg-[#F3C548]" />
              <p className="text-sm italic text-[#F9DC85] sm:text-lg">
                Powering the Next Era of Energy!
              </p>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-xl lg:mx-0 text-sm leading-7 text-slate-200 sm:text-base"
            >
              India’s premier energy and electrical technology conference uniting
              policymakers, industry leaders, innovators, utilities, researchers,
              and solution providers to drive the next wave of digitalisation,
              sustainability, and intelligent power systems.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row lg:justify-start">
              <Link
                to="/register"
                className="group inline-flex items-center gap-5 rounded-full bg-gradient-to-r from-[#D6A92D] to-[#F9D057] py-2 pl-7 pr-2 text-sm font-bold text-[#081321] shadow-[0_10px_35px_rgba(243,197,72,0.25)] transition hover:-translate-y-0.5"
              >
                Register Now
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#081321] text-[#F3C548]">
                  <ArrowRight size={20} className="transition group-hover:translate-x-1" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setShowVideo(true)}
                className="inline-flex items-center gap-3 text-sm font-semibold"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F3C548] text-[#F3C548]">
                  <Play size={18} fill="currentColor" />
                </span>
                Watch Event Overview
              </button>
            </motion.div>

          </motion.div>
        </div>

        {/* Mobile / tablet: artwork text ke neeche */}
        <img
          src="/Herobg.png"
          alt=""
          className="-mx-5 mt-8 aspect-square w-[calc(100%+2.5rem)] max-w-xl self-center object-cover object-right [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_85%,transparent)] sm:-mx-8 lg:hidden"
        />

        {/* 4 chips: mobile par neeche 2x2, desktop par right-bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-4 grid w-full max-w-md grid-cols-2 gap-3 lg:absolute lg:bottom-24 lg:right-[max(2rem,calc((100%-80rem)/2))] lg:mt-0 lg:w-[480px] xl:w-[540px]"
        >
          {chips.map((chip) => (
            <Chip key={chip.label} {...chip} />
          ))}
        </motion.div>

        {showVideo && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Event overview video"
            onClick={() => setShowVideo(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          >
            <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setShowVideo(false)}
                aria-label="Close video"
                className="absolute -top-10 right-0 text-white"
              >
                <X size={28} />
              </button>
              <video src={VIDEO_SRC} controls autoPlay className="w-full rounded-xl" />
            </div>
          </div>
        )}
      </section>
    </MotionConfig>
  );
}