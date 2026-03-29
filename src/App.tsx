import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import People from './components/sections/People';
import FeaturedPlays from './components/sections/FeaturedPlays';
import Gallery from './components/sections/Gallery';
import Reel from './components/sections/Reel';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <div className="bg-[#0a0a0a]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedPlays />
        <Gallery />
        <Reel />
        <People />
        <Contact />
      </main>
    </div>
  );
}