import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    company: "ABB India",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "ETES provided an excellent platform to connect with industry leaders and generate quality business opportunities.",
  },
  {
    name: "Amit",
    company: "Schneider Electric",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    review:
      "The conference sessions and exhibition were world-class. We made valuable partnerships during the event.",
  },
  {
    name: "Neha Gupta",
    company: "Siemens",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    review:
      "One of India's best Electrical & Energy exhibitions. Looking forward to ETES 2026.",
  },
];

const smoothEase = [0.16, 1, 0.3, 1];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-24">

      {/* Background */}
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#16709A]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#F3C548]/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-[#D6A92D]/30 bg-[#F3C548]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[2.5px] text-[#B98823] sm:text-xs">
            Testimonials
          </span>

          <p className="mt-6 text-3xl font-bold tracking-tight text-[#081321] sm:text-4xl lg:text-5xl">
            What Industry Leaders Say
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Hear from exhibitors, delegates and partners who experienced ETES.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">

          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: smoothEase,
              }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-[26px] border border-[#D6AD55]/30 bg-[#23445B] p-7 transition-all duration-300 hover:border-[#E8B84B]/60 hover:bg-[#294B62] hover:shadow-[0_18px_45px_rgba(8,19,33,0.16)] sm:p-8"
            >


              {/* Stars */}
              <div className="relative flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className="fill-[#E8B84B] text-[#E8B84B]"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="relative mt-7 flex-1 text-[15px] leading-8 text-white/80">
                "{item.review}"
              </p>

              {/* Divider */}
              <div className="my-7 h-px bg-white/10" />

              {/* Person */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-14 w-14 rounded-full border-2 border-[#E8B84B]/60 object-cover"
                />

                <div className="min-w-0">
                  <p className="text-base font-bold text-white">
                    {item.name}
                  </p>

                  <p className="mt-1 text-xs font-medium text-[#E8B84B]">
                    {item.company}
                  </p>
                </div>
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E8B84B] transition-all duration-500 group-hover:w-full" />

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}