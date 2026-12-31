import AboutHero from "../components/about/AboutHero";
import AboutSpeakers from "../components/about/AboutSpeakers";
import WhyParticipate from "../components/about/WhyParticipate";
import EventLocation from "../components/about/EventLocation";

import ContactCTA from "../components/about/ContactCTA";
export default function AboutPage() {
  return (
    <div className="bg-[#1C364B] text-white font-['Jost',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Jost:wght@300;400;500;600&display=swap');
      `}</style>

      <AboutHero />
      <AboutSpeakers />
      {/* <WhyParticipate /> */}
      <EventLocation />

      <ContactCTA />
    </div>
  );
}
