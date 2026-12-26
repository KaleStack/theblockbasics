import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SocialProof } from "./components/SocialProof";
import { Topics } from "./components/Topics";
import { HowItWorks } from "./components/HowItWorks";
import { SampleReels } from "./components/SampleReels";
import { Benefits } from "./components/Benefits";
import { Newsletter } from "./components/Newsletter";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ui/ScrollToTop";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <SocialProof />
        <Topics />
        <HowItWorks />
        <SampleReels />
        <Benefits />
        <Newsletter />
        <FAQ />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
