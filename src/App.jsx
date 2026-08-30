import { useState, useEffect } from 'react';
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

  // Disable right-click globally on the website
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };
    document.addEventListener('contextmenu', handleContextMenu, true);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, true);
    };
  }, []);

  // Block F12, Ctrl+Shift+I, Ctrl+Shift+K, Ctrl+Shift+J (Developer Tools)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // F12 - Opens DevTools
      if (e.key === 'F12' || e.code === 'F12') {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+I or Cmd+Shift+I - Inspect Element
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+K or Cmd+Shift+K - Console
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'K' || e.key === 'k')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+J or Cmd+Shift+J - Console Alternative
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'J' || e.key === 'j')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+C or Cmd+Shift+C - Inspect Element Alternative
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, []);

  // Prevent screenshots and screen recording
  useEffect(() => {
    // Detect and prevent screen capture via API
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
      navigator.mediaDevices.getDisplayMedia = async () => {
        alert('Screen recording and screenshots are not allowed on this website.');
        throw new Error('Screen capture is disabled');
      };
    }

    // Detect screen sharing via document visibility
    const handleVisibilityChange = () => {
      if (document.hidden) {
        console.warn('Screen sharing detected');
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Prevent keyboard shortcuts for screenshots - GLOBAL
    const handleKeyDown = (e) => {
      // Block all common screenshot shortcuts
      const isScreenshotAttempt = 
        e.key === 'PrintScreen' ||
        e.code === 'PrintScreen' ||
        (e.shiftKey && e.key === 'PrintScreen') ||
        (e.shiftKey && e.code === 'PrintScreen') ||
        // Windows: Shift+S (common screenshot)
        (e.shiftKey && (e.key === 's' || e.key === 'S')) ||
        // Windows: Shift+Windows+S
        (e.metaKey && e.shiftKey && (e.key === 's' || e.key === 'S')) ||
        // Windows: Windows+PrintScreen
        (e.metaKey && (e.key === 'PrintScreen' || e.code === 'PrintScreen')) ||
        // Mac: Cmd+Shift+3, Cmd+Shift+4, Cmd+Shift+5
        (e.metaKey && e.shiftKey && (e.key === '3' || e.key === '4' || e.key === '5')) ||
        // Linux & Windows: Ctrl+Print
        (e.ctrlKey && (e.key === 'PrintScreen' || e.code === 'PrintScreen')) ||
        // Snip & Sketch alternative
        (e.ctrlKey && e.shiftKey && (e.key === 's' || e.key === 'S')) ||
        // Ctrl+Alt+S (another screenshot tool)
        (e.ctrlKey && e.altKey && (e.key === 's' || e.key === 'S')) ||
        // Alt+Print Screen
        (e.altKey && (e.key === 'PrintScreen' || e.code === 'PrintScreen'));

      if (isScreenshotAttempt) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        console.warn('Screenshot/Screen record attempt blocked');
        return false;
      }
    };

    // Add listener with capture phase to intercept EARLY
    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('keyup', handleKeyDown, true);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyDown, true);

    // Prevent copy/paste to avoid content theft
    const handleCopy = (e) => {
      e.preventDefault();
      console.warn('Copy attempt blocked');
    };
    document.addEventListener('copy', handleCopy);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('keyup', handleKeyDown, true);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyDown, true);
      document.removeEventListener('copy', handleCopy);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* <Navbar onContactClick={() => setPhoneOpen(true)} /> */}
      <main className="w-full">
        <Hero onContactClick={() => setPhoneOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact onPhoneClick={() => setPhoneOpen(true)} />
      </main>
      <Footer />
      <PhoneModal isOpen={phoneOpen} onClose={() => setPhoneOpen(false)} />
    </div>
  );
}

export default App;
