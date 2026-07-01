import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RevivalStory from "./components/RevivalStory";
import WhyRevive from "./components/WhyRevive";
import Tokenomics from "./components/Tokenomics";
import Roadmap from "./components/Roadmap";
import LiveChart from "./components/LiveChart";
import MemeGallery from "./components/MemeGallery";
import Community from "./components/Community";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="scanlines">
      <Navbar />
      <Hero />
      <RevivalStory />
      <WhyRevive />
      <Tokenomics />
      <Roadmap />
      <LiveChart />
      <MemeGallery />
      <Community />
      <Footer />
    </div>
  );
}
