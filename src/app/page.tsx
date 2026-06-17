import IntelligenceGateway from "@/components/IntelligenceGateway";
import StoryChapters from "@/components/StoryChapters";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import SignalStream from "@/components/SignalStream";
import ManifestoTeaser from "@/components/ManifestoTeaser";
import FinalCTA from "@/components/FinalCTA";
import DNAHelix from "@/components/DNAHelix";

export default function Home() {
  return (
    <>
      <DNAHelix />
      <IntelligenceGateway />
      <SignalStream />
      <StoryChapters />
      <CapabilitiesSection />
      <ManifestoTeaser />
      <FinalCTA />
    </>
  );
}
