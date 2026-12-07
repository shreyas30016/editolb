import { About } from './components/About';
import { Contact } from './components/Contact';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { TechStrip } from './components/TechStrip';

export function App() {
  return (
    <div className="min-h-screen bg-[#050506] text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <TechStrip />
        <Services />
        <Process />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
