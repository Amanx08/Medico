'use client';

import { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import Header from '@/components/Header';
import PageBanner from '@/components/PageBanner';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Footer from '@/components/Footer';
import ScrollTop from '@/components/ScrollTop';
import Preloader from '@/components/Preloader';

export default function AboutPage() {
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
      <PageBanner title="About Us" breadcrumbs={['About']} />
      <main className="main">
        <About />
        <Stats />
      </main>
      <Footer />
      <ScrollTop visible={showScrollTop} />
    </>
  );
}
