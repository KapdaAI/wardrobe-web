import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { StatStrip } from "./components/StatStrip";
import { SmartCapture } from "./components/SmartCapture";
import { FeatureGrid } from "./components/FeatureGrid";
import { HowItWorks } from "./components/HowItWorks";
import { Upcoming } from "./components/Upcoming";
import { Download } from "./components/Download";
import { Faq } from "./components/Faq";
import { ClosingCTA } from "./components/ClosingCTA";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <StatStrip />
        <SmartCapture />
        <FeatureGrid />
        <HowItWorks />
        <Upcoming />
        <Download />
        <Faq />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
