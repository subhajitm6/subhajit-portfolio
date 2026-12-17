import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import DeveloperTerminal from './components/DeveloperTerminal';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';
import AbstractBackground from './components/ui/AbstractBackground';

function App() {
  useEffect(() => {
    const handleClick = (e) => {
      const pulse = document.createElement('div');
      pulse.className = 'click-pulse';
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      document.body.appendChild(pulse);
      
      setTimeout(() => {
        pulse.remove();
      }, 500);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log('Visitor location captured:', {
            latitude,
            longitude,
            timestamp: new Date(position.timestamp).toISOString()
          });
        },
        (error) => {
          console.log('Visitor geolocation access declined or unavailable:', error.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    } else {
      console.log('Geolocation is not supported by this browser.');
    }
  }, []);

  return (
    <div className="relative bg-theme-1 min-h-screen text-theme-6 overflow-x-hidden transition-colors duration-300">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <DeveloperTerminal />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      
      {/* UI Utilities & Abstract Accents on Top Layer */}
      <AbstractBackground />
      <ScrollProgress />
      <CustomCursor />
    </div>
  );
}

export default App;
