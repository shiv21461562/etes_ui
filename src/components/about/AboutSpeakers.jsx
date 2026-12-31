import { motion, MotionConfig } from "framer-motion";
import { Link } from "react-router-dom";

// Speaker Images
import ImteyazSiddiqui from "../../assets/speakers/ImteyazSiddiqui.avif";
import DrDiegoRobalino from "../../assets/speakers/DrDiegoRobalino.avif";
import DrVSKVHarish from "../../assets/speakers/DrVSKVHarish.avif";
import ShashankGupta from "../../assets/speakers/ShashankGupta.avif";

const featuredSpeakers = [
  { name: "Imteyaz Siddiqui", role: "Vice President", org: "Polywater APAC & GCC", img: ImteyazSiddiqui },
  { name: "Dr. Diego Robalino", role: "Global Industry Director", org: "Megger USA", img: DrDiegoRobalino },
  { name: "Dr. V.S.K.V. Harish", role: "Assistant Professor", org: "NSUT", img: DrVSKVHarish },
  { name: "Shashank Gupta", role: "PhD Research Scholar", org: "IIT Roorkee", img: ShashankGupta },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const rise = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function AboutSpeakers() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={container}
        className="bg-white py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 text-center">
          <motion.p
            variants={rise}
            className="font-['Playfair_Display',serif] text-4xl font-bold text-[#1C364B] md:text-5xl"
          >
            ETES 2026 Speakers
          </motion.p>

          {/* Gold accent line */}
          <motion.div variants={rise} className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-[#D6AD55]" />

          <motion.p variants={rise} className="mx-auto mt-5 max-w-xl leading-relaxed text-gray-600">
            Learn from leading Electrical, Energy &amp; Utility experts sharing
            knowledge, insights and innovations.
          </motion.p>

          <motion.ul
            variants={container}
            className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {featuredSpeakers.map((speaker) => (
              <motion.li key={speaker.name} variants={rise} className="flex">
                <article className="group mx-auto flex w-full flex-col rounded-3xl border border-[#D6AD55]/45 border-b-4 border-b-[#D6AD55] bg-[#1C364B] p-5 text-left shadow-[0_18px_40px_-20px_rgba(28,54,75,0.55)] transition duration-300 hover:-translate-y-2 hover:border-[#D6AD55] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <img
                    src={speaker.img}
                    alt={speaker.name}
                    loading="lazy"
                    className="mx-auto h-40 w-40 rounded-2xl bg-white object-cover object-top ring-2 ring-[#D6AD55]"
                  />

                  <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[3px] text-[#E8B84B]">
                    {speaker.org}
                  </p>
                  <h3 className="mt-2 text-center text-xl font-bold leading-snug text-white">{speaker.name}</h3>
                  <p className="mt-1 text-center text-sm leading-relaxed text-white/70">{speaker.role}</p>

                  <div className="mt-auto pt-4">
                    <Link
                      to="/speakers"
                      aria-label={`Know more about ${speaker.name}`}
                      className="flex items-center justify-between border-t border-white/15 pt-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8B84B]"
                    >
                      Know more
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D6AD55] text-[#1C364B] transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <path d="M7 17 17 7M8 7h9v9" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </article>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div variants={rise} className="mt-14">
            <Link
              to="/speakers"
              className="inline-block rounded-full bg-[#1C364B] px-9 py-3.5 text-sm font-semibold text-white ring-1 ring-[#D6AD55] ring-offset-4 transition-colors duration-300 hover:bg-[#D6AD55] hover:text-[#1C364B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#1C364B]"
            >
              View all speakers
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </MotionConfig>
  );
}