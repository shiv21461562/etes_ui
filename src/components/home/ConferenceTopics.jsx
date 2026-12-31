import { useState } from "react";
import { Activity, ChevronRight, Cpu, Leaf, Network, ShieldCheck, Zap } from "lucide-react";

// "mark" is the part of desc that gets highlighted
const topics = [
  { title: "Power Transformers", subtitle: "Power & Reliability", desc: "Latest innovations in transformer technology and reliability.", mark: "transformer technology", icon: Zap },
  { title: "Transmission & Distribution", subtitle: "Grid Infrastructure", desc: "Modern transmission, distribution and smart grid infrastructure.", mark: "smart grid", icon: Network },
  { title: "Testing & Measuring", subtitle: "Precision & Performance", desc: "Advanced testing, diagnostics and precision measuring solutions.", mark: "precision measuring", icon: Activity },
  { title: "Electrical & Fire Safety", subtitle: "Protection & Compliance", desc: "Safety systems, compliance and electrical protection.", mark: "electrical protection", icon: ShieldCheck },
  { title: "Renewable Energy", subtitle: "Sustainable Future", desc: "Solar, wind and sustainable energy technologies.", mark: "sustainable energy", icon: Leaf },
  { title: "Smart Technologies & AI", subtitle: "Digital Innovation", desc: "Artificial Intelligence, IoT and digital transformation.", mark: "Artificial Intelligence", icon: Cpu },
];

const DURATION = 2.5; // seconds per topic

const ConferenceTopics = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = topics[active];
  const Watermark = current.icon;
  const [before, after] = current.desc.split(current.mark);

  return (
    <section className="relative left-1/2 mt-24 w-screen -translate-x-1/2 bg-white px-4 py-14 sm:px-8">
      <style>{`@keyframes topic-line { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes topic-slide { from { transform: translateY(105%); } to { transform: translateY(0); } }
        .topic-slide { animation: topic-slide 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }`}</style>

      {/* heading */}
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold tracking-tight text-[#1C364B] sm:text-5xl">Conference Topics</h2>
        <div className="mx-auto mt-4 h-[3px] w-24 rounded-full bg-[#E8B84B]" />
      </div>

      <div
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        className="mx-auto grid max-w-6xl gap-3 rounded-[32px] border border-[#E8B84B] bg-[#1C364B] p-3 lg:grid-cols-[300px_1fr]">
        {/* LEFT: tabs */}
        <div className="flex flex-col justify-center gap-2 p-1">
          {topics.map(({ title, subtitle, icon: Icon }, i) => {
            const open = i === active;

            return (
              <button
                key={title}
                type="button"
                onClick={() => setActive(i)}
                // onMouseMove: only a real cursor movement selects, not tabs shifting under it
                onMouseMove={() => setActive(i)}
                aria-current={open}
                className={`relative flex items-center gap-3 overflow-hidden rounded-xl border px-3 text-left transition-all duration-300 ${
                  open ? "border-[#E8B84B] bg-white py-3" : "border-[#E8B84B]/50 py-2 hover:border-[#E8B84B] hover:bg-white/5"
                }`}
              >
                {open && <span className="absolute inset-y-5 left-0 w-1.5 rounded-r-full bg-[#E8B84B]" />}

                <span
                  className={`flex shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                    open ? "h-10 w-10 bg-[#FFF5DC] text-[#B07D14]" : "h-8 w-8 bg-white/5 text-slate-400"
                  }`}
                >
                  <Icon size={open ? 19 : 16} />
                </span>

                <span className="flex-1">
                  <span className={`block font-semibold ${open ? "text-sm text-[#1C364B]" : "text-[13px] text-slate-300"}`}>
                    {title}
                  </span>
                  {open && <span className="block text-xs text-slate-500">{subtitle}</span>}
                </span>

                {open && <ChevronRight size={18} className="shrink-0 text-[#B07D14]" />}

                {/* bottom border fills, then the next topic opens */}
                {open && (
                  <span
                    onAnimationEnd={() => setActive((i + 1) % topics.length)}
                    className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#E8B84B]"
                    style={{
                      animation: `topic-line ${DURATION}s linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* RIGHT: content */}
        <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden text-center rounded-3xl border border-[#E8B84B]/60 bg-[#1C364B] p-7 sm:p-14">
     

          {/* key restarts the slide animation on every change */}
          <div key={active} className="relative flex w-full flex-col items-center">
            <div className="overflow-hidden">
              <h3 className="topic-slide pb-2 text-3xl font-bold text-white sm:text-4xl">{current.title}</h3>
            </div>
            <div className="topic-slide mt-5 h-[3px] w-14 rounded-full bg-[#E8B84B]" />

            <div className="mt-7 overflow-hidden">
            <p className="topic-slide max-w-xl pb-1 text-2xl leading-relaxed text-white sm:text-3xl sm:leading-relaxed">
              “{before}
              <span className="text-[#E8B84B]">{current.mark}</span>
              {after}”
            </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConferenceTopics;