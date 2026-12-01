import {useState} from 'react';
import {AboutStudio} from './components/AboutStudio';
import {BookingForm} from './components/BookingForm';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {Portfolio} from './components/Portfolio';
import {PortfolioItem} from './data/studioConfig';

export default function App() {
  const [preselectedArtist, setPreselectedArtist] = useState<string>('');
  const [prefilledIdea, setPrefilledIdea] = useState<string>('');

  const handleRequestSimilar = (item: PortfolioItem) => {
    setPreselectedArtist(item.artist);
    setPrefilledIdea(
      `Inspired by "${item.title}" (${item.style}, ${item.dimensions}). My custom idea: `
    );
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main>
        <Hero />
        <AboutStudio
          onSelectArtist={(artist) => setPreselectedArtist(artist)}
          onApplyEstimate={(idea) => setPrefilledIdea(idea)}
        />
        <Portfolio onRequestSimilar={handleRequestSimilar} />
        <BookingForm preselectedArtist={preselectedArtist} prefilledIdea={prefilledIdea} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
