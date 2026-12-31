import { motion, MotionConfig } from "framer-motion";

// Speaker Images
import AtherSalim from "../../assets/speakers/AtherSalim.avif";
import DrDiegoRobalino from "../../assets/speakers/DrDiegoRobalino.avif";
import DrVSKVHarish from "../../assets/speakers/DrVSKVHarish.avif";
import ImteyazSiddiqui from "../../assets/speakers/ImteyazSiddiqui.avif";
import JayeshPatel from "../../assets/speakers/JayeshPatel.avif";
import PKPattanaik from "../../assets/speakers/PKPattanaik.avif";
import RajeshArora from "../../assets/speakers/RajeshArora.avif";
import RamaniMani from "../../assets/speakers/RamaniMani.avif";
import SaiMynampati from "../../assets/speakers/SaiMynampati.avif";
import ShashankGupta from "../../assets/speakers/ShashankGupta.avif";
import ShitalShah from "../../assets/speakers/ShitalShah.avif";
import ShyamRavindran from "../../assets/speakers/ShyamRavindran.avif";
import SiddharthBajoria from "../../assets/speakers/SiddharthBajoria.avif";
import SushilVarshney from "../../assets/speakers/SushilVarshney.avif";
import YogeshSood from "../../assets/speakers/YogeshSood.avif";

const speakers = [
  { name: "Imteyaz Siddiqui", role: "Vice President", org: "Polywater APAC & GCC", img: ImteyazSiddiqui },
  { name: "Er. P.K. Pattanaik", role: "Director", org: "OPTCL", img: PKPattanaik },
  { name: "Ather Salim", role: "Director & Owner", org: "Next Gen Equipments P. Ltd", img: AtherSalim },
  { name: "Shyam Ravindran", role: "Managing Director", org: "Sonel India", img: ShyamRavindran },
  { name: "Yogesh Sood", role: "Advisor - Application Technology", org: "PTESS", img: YogeshSood },
  { name: "Shital Shah", role: "Sales Director-India, Jason, ANZ", org: "Qualitrol", img: ShitalShah },
  { name: "Ramani Mani", role: "Founder & MD", org: "Modutec Ready Panels Pvt. Ltd", img: RamaniMani },
  { name: "Sai Mynampati", role: "Head of Operations", org: "IPEC, UK", img: SaiMynampati },
  { name: "Dr. Diego Robalino", role: "Global Industry Director", org: "Utilities Transformer at Megger USA", img: DrDiegoRobalino },
  { name: "Sushil Varshney", role: "Director", org: "Tech-Pubs Media Pvt Ltd", img: SushilVarshney },
  { name: "Jayesh Patel", role: "BDM", org: "Megger India", img: JayeshPatel },
  { name: "Rajesh Arora", role: "Senior Manager (Technical)", org: "Delhi Transco Ltd.", img: RajeshArora },
  { name: "Siddharth Bajoria", role: "Technical Sales Manager India", org: "Qualitrol Iris Power", img: SiddharthBajoria },
  { name: "Dr. V.S.K.V. Harish", role: "Assistant Professor", org: "NSUT", img: DrVSKVHarish },
  { name: "Shashank Gupta", role: "PhD Research Scholar", org: "IIT Roorkee", img: ShashankGupta },
];

const ease = [0.22, 1, 0.36, 1];

const card = {
  hidden: { opacity: 0, y: 36 },
  visible: (column) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease, delay: column * 0.12, delayChildren: column * 0.12 + 0.2, staggerChildren: 0.08 },
  }),
};

const photo = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1, ease } },
};

const text = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export default function SpeakersList() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white px-4 pt-36 pb-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-12 text-center"
        >
          <p role="heading" aria-level={1} className="font-['Playfair_Display',serif] text-3xl font-bold text-[#1C364B] md:text-4xl">
            Meet the Experts
          </p>
          <div className="mx-auto mt-4 h-[3px] w-16 rounded-full bg-[#D6AD55]" />
        </motion.div>

        <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {speakers.map((speaker, index) => (
            <motion.li
              key={speaker.name}
              custom={index % 3}
              variants={card}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex"
            >
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.6, ease }}
                className="group relative mx-auto flex w-full max-w-sm flex-col items-center overflow-hidden rounded-3xl border border-[#D6AD55]/45 border-b-4 border-b-[#D6AD55] bg-[#1C364B] px-5 py-7 text-center shadow-[0_18px_40px_-20px_rgba(28,54,75,0.55)] transition-[box-shadow,border-color] duration-700 ease-out hover:border-[#E8B84B] hover:shadow-[0_28px_50px_-20px_rgba(214,173,85,0.4)]"
              >
                {/* Shine sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-2/3 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-[left] duration-[1400ms] ease-in-out group-hover:left-[130%] motion-reduce:hidden"
                />

                {/* Photo with turning gold frame */}
                <motion.div variants={photo} className="relative h-44 w-44 overflow-hidden rounded-3xl p-[3px]">
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-10 bg-[conic-gradient(#D6AD55_0deg,#FFF1C4_60deg,#D6AD55_120deg,rgba(214,173,85,0.25)_220deg,#D6AD55_360deg)]"
                  />
                  <div className="relative h-full w-full overflow-hidden rounded-[1.35rem] bg-white">
                    <img
                      src={speaker.img}
                      alt={speaker.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                </motion.div>

                <motion.p variants={text} className="mt-5 text-xs font-semibold uppercase tracking-[2px] text-[#E8B84B]">{speaker.org}</motion.p>
                <motion.p variants={text} className="mt-2 text-lg font-bold text-white">{speaker.name}</motion.p>
                <motion.p variants={text} className="mt-1 text-sm text-white/70">{speaker.role}</motion.p>
                <div className="mt-auto pt-4">
                  <div className="h-[2px] w-10 rounded-full bg-[#D6AD55] transition-all duration-700 ease-out group-hover:w-28" />
                </div>
              </motion.article>
            </motion.li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  );
}