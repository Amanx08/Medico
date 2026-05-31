'use client';

import { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import Header from './Header';
import Hero from './Hero';
import Stats from './Stats';
import Services from './Services';
import FAQ from './FAQ';
import Testimonials from './Testimonials';
import Gallery from './Gallery';
import Footer from './Footer';
import ScrollTop from './ScrollTop';
import Preloader from './Preloader';

export default function HomePage() {
  const [mobileNavActive, setMobileNavActive] = useState(false);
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
      setShowScrollTop(window.scrollY > 100);
    };

    AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false });

    if (document.readyState === 'complete') {
      hidePreloader();
    } else {
      window.addEventListener('load', hidePreloader);
    }

    window.addEventListener('scroll', handleScroll);

    return () => {
      lightbox?.destroy();
      window.removeEventListener('load', hidePreloader);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileNav = () => {
    setMobileNavActive((current) => !current);
  };

  return (
    <>
      {preloaderVisible && <Preloader />}
      <Header
        mobileNavActive={mobileNavActive}
        onToggleMobileNav={toggleMobileNav}
      />
      <main className="main">
        <Hero />
        <Stats />
        <Services />
        <FAQ />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
      <ScrollTop visible={showScrollTop} />
    </>
  );
}
