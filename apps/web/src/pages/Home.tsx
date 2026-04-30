import HeroSection from "../components/HeroSection";
import TryItSection from "../components/TryItSection";
import StatsSection from "../components/StatsSection";
import ArtDivider from "../components/ArtDivider";
import BioPagesSection from "../components/BioPagesSection";
import FormsSection from "../components/FormsSection";
import EverythingSection from "../components/EverythingSection";
import SupportedAppsSection from "../components/SupportedAppsSection";
import PricingSection from "../components/PricingSection";
import CTASection from "../components/CTASection";
import RoadmapSection from "../components/RoadmapSection";

// Pan-Asian art used between sections — both public domain via Wikimedia.
// Hokusai's Great Wave (Japan) and a Chinese ink-style mountain landscape
// give the page two distinct visual breaths without needing custom art.
const WAVE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Great_Wave_off_Kanagawa.jpg/1280px-The_Great_Wave_off_Kanagawa.jpg";
const MOUNTAIN =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Wang_Hui_-_A_Thousand_Peaks_and_Myriad_Ravines.jpg/1280px-Wang_Hui_-_A_Thousand_Peaks_and_Myriad_Ravines.jpg";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TryItSection />
      <StatsSection />
      <ArtDivider
        src={WAVE}
        alt="The Great Wave off Kanagawa, by Hokusai"
        caption="波 — The Wave"
      />
      <BioPagesSection />
      <FormsSection />
      <EverythingSection />
      <SupportedAppsSection />
      <ArtDivider
        src={MOUNTAIN}
        alt="A Thousand Peaks and Myriad Ravines, by Wang Hui"
        caption="山水 — Mountains and Water"
      />
      <PricingSection />
      <RoadmapSection />
      <CTASection />
    </>
  );
}
