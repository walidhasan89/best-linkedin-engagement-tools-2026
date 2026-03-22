import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyMatters from './components/WhyMatters';
import TopTools from './components/TopTools';
import ComparisonTable from './components/ComparisonTable';
import HowToChoose from './components/HowToChoose';
import WhyReplyChief from './components/WhyReplyChief';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050810] relative">
      <Navbar />
      <main>
        <Hero />
        <WhyMatters />
        <TopTools />
        <ComparisonTable />
        <HowToChoose />
        <WhyReplyChief />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
