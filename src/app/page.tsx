import DNAHelix from "@/components/DNAHelix";
import IntelligenceGateway from "@/components/IntelligenceGateway";
import StoryChapters from "@/components/StoryChapters";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import SignalStream from "@/components/SignalStream";
import ManifestoSection from "@/components/ManifestoSection";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <DNAHelix />
      <IntelligenceGateway />
      <StoryChapters />
      <CapabilitiesSection />
      <SignalStream />
      <ManifestoSection />
      <FinalCTA />
    </>
  );
}
