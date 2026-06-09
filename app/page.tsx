import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TrustBand } from "@/components/TrustBand";
import { Services } from "@/components/Services";
import { FenceBuild } from "@/components/FenceBuild";
import { Gallery } from "@/components/Gallery";
import { WhyDan } from "@/components/WhyDan";
import { Reviews } from "@/components/Reviews";
import { QuoteCTA } from "@/components/QuoteCTA";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBand />
        <Services />
        <FenceBuild />
        <Gallery />
        <WhyDan />
        <Reviews />
        <QuoteCTA />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
