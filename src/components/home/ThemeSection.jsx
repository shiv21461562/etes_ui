
import ConferenceVision from "./ConferenceVision";
import ConferenceTopics from "./ConferenceTopics";
import KeyHighlights from "./KeyHighlights";

const ThemeSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F5F7F9] px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <ConferenceVision />
        <ConferenceTopics />
        <KeyHighlights />
      </div>
    </section>
  );
};

export default ThemeSection;
