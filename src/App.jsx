import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PhoneModal from './components/ui/PhoneModal';
import useAOS from './hooks/useAOS';

function App() {
  const [phoneOpen, setPhoneOpen] = useState(false);
  useAOS();

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white selection:bg-blue-500/30">
      <Navbar onContactClick={() => setPhoneOpen(true)} />
      <main className="w-full">
        <Hero onContactClick={() => setPhoneOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact onPhoneClick={() => setPhoneOpen(true)} />
      </main>
      <Footer />
      <PhoneModal isOpen={phoneOpen} onClose={() => setPhoneOpen(false)} />
    </div>
  );
}

export default App;
