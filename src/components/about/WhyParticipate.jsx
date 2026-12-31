import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import ImteyazSiddiqui from "../../assets/speakers/ImteyazSiddiqui.avif";
import DrDiegoRobalino from "../../assets/speakers/DrDiegoRobalino.avif";
import DrVSKVHarish from "../../assets/speakers/DrVSKVHarish.avif";
import ShashankGupta from "../../assets/speakers/ShashankGupta.avif";

const featuredSpeakers = [
  {
    name: "Imteyaz Siddiqui",
    role: "Vice President",
    org: "Polywater Apac & Gcc",
    img: ImteyazSiddiqui,
  },
  {
    name: "Dr. Diego Robalino",
    role: "Global Industry Director",
    org: "Megger USA",
    img: DrDiegoRobalino,
  },
  {
    name: "Dr. V.S.K.V Harish",
    role: "Assistant Professor",
    org: "NSUT",
    img: DrVSKVHarish,
  },
  {
    name: "Shashank Gupta",
    role: "PHD Research Scholar",
    org: "IIT, Roorkee",
    img: ShashankGupta,
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export default function AboutSpeakers() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="py-24 overflow-hidden bg-[#1C364B]"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">

        <motion.span
          variants={fadeInUp}
          className="inline-flex items-center gap-3 text-yellow-600 uppercase tracking-[5px] text-sm font-semibold before:content-[''] before:w-9 before:h-px before:bg-yellow-500 after:content-[''] after:w-9 after:h-px after:bg-yellow-500"
        >
          Meet The Voices
        </motion.span>

        <motion.h2
          variants={fadeInUp}
          className="font-['Playfair_Display',serif] font-bold text-5xl mt-5 text-gray-900"
        >
          ETES 2026 Speakers
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="mt-4 text-gray-600 max-w-2xl mx-auto"
        >
          Learn from India's top Electrical, Energy &amp; Utility experts
          sharing knowledge, insights and innovations.
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16"
        >
          {featuredSpeakers.map((speaker, index) => (
            <motion.div
              key={index}
              variants={scaleUp}
              whileHover={{ scale: 1.05 }}
              className="group flex flex-col items-center"
            >
              {/* Circular Image */}
              <div className="relative w-48 h-48 mx-auto">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  src={speaker.img}
                  alt={speaker.name}
                  className="w-48 h-48 rounded-full object-cover"
                />

                <div className="absolute inset-0 rounded-full border-2 border-yellow-400/20 group-hover:border-yellow-400/40 transition-all duration-300 scale-110"></div>
              </div>

              {/* Speaker Details */}
              <div className="mt-6 text-center">
                <h3 className="text-gray-900 font-bold text-lg">
                  {speaker.name}
                </h3>

                <p className="text-gray-600 text-sm">
                  {speaker.role}
                </p>

                <p className="text-gray-500 text-sm">
                  {speaker.org}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link
            to="/speakers"
            className="mt-12 inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-8 py-3 rounded-full font-semibold uppercase tracking-wider text-sm hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:shadow-[0_8px_25px_rgba(212,175,55,0.4)] hover:gap-3"
          >
            View All Speakers
          </Link>
        </motion.div>

      </div>
    </motion.section>
  );
}
