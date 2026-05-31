'use client';

import { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Stats from './Stats';
import Services from './Services';
import Appointment from './Appointment';
import Departments from './Departments';
import Doctors from './Doctors';
import FAQ from './FAQ';
import Testimonials from './Testimonials';
import Gallery from './Gallery';
import Contact from './Contact';
import Footer from './Footer';
import ScrollTop from './ScrollTop';
import Preloader from './Preloader';

const sectionIds = [
  'hero',
  'about',
  'stats',
  'services',
  'appointment',
  'departments',
  'doctors',
  'faq',
  'testimonials',
  'gallery',
  'contact'
];

export default function HomePage() {
  const [mobileNavActive, setMobileNavActive] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const bodyClassAdded = useRef(false);

  useEffect(() => {
    if (!bodyClassAdded.current) {
      document.body.classList.add('index-page');
      bodyClassAdded.current = true;
    }
    document.body.classList.toggle('mobile-nav-active', mobileNavActive);

    return () => {
      document.body.classList.remove('mobile-nav-active');
      document.body.classList.remove('index-page');
    };
  }, [mobileNavActive]);

  useEffect(() => {
    let lightbox;
    import('glightbox').then((module) => {
      lightbox = module.default({ selector: '.glightbox' });
    });

    const hidePreloader = () => setPreloaderVisible(false);
    const handleScroll = () => {
      const position = window.scrollY + 200;
      setShowScrollTop(window.scrollY > 100);

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;
        if (position >= section.offsetTop && position <= section.offsetTop + section.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };

    AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false });

    if (document.readyState === 'complete') {
      hidePreloader();
    } else {
      window.addEventListener('load', hidePreloader);
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('load', handleScroll);
    handleScroll();

    return () => {
      lightbox?.destroy();
      window.removeEventListener('load', hidePreloader);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('load', handleScroll);
    };
  }, []);

  const handleNavLinkClick = () => {
    if (mobileNavActive) {
      setMobileNavActive(false);
    }
  };

  const toggleMobileNav = () => {
    setMobileNavActive((current) => !current);
  };

  return (
    <>
      {preloaderVisible && <Preloader />}
      <Header
        activeSection={activeSection}
        mobileNavActive={mobileNavActive}
        onToggleMobileNav={toggleMobileNav}
        onNavLinkClick={handleNavLinkClick}
      />
      <main className="main">
        <Hero />
        <About />
        <Stats />
        <Services />
        <Appointment />
        <Departments />
        <Doctors />
        <FAQ />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ScrollTop visible={showScrollTop} />
    </>
  );
}
