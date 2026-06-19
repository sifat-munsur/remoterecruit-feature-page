import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import GlobalReach from "./components/GlobalReach";
import FeeFree from "./components/FeeFree";
import ShowcaseTalents from "./components/ShowcaseTalents";
import HelpSection from "./components/HelpSection";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <GlobalReach />
      <FeeFree />
      <ShowcaseTalents />
      <HelpSection />
      
      <FAQ />
      
      <Pricing />
      <Footer />
    </div>
  );
}
