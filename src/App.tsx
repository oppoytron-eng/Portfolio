/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Loader from './components/Loader';
import BackgroundWaves from './components/BackgroundWaves';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './pages/Projects';
import FeaturedProjects from './components/FeaturedProjects';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import ProjectDetail from './pages/ProjectDetail';

gsap.registerPlugin(ScrollTrigger);

function ScrollToAnchor() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      try {
        // Remove the # and decode, then re-add # for querySelector
        // Or better: use document.getElementById with the decoded ID
        const targetId = decodeURIComponent(hash.substring(1));
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } catch (e) {
        console.error("Invalid anchor:", hash, e);
      }
    }
  }, [hash]);
  return null;
}

function Home() {
  return (
    <div className="relative z-20">
      <Hero />
      <About />
      <FeaturedProjects />
      <TechStack />
      <Contact />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(
    () => window.location.pathname === '/' && !sessionStorage.getItem('intro')
  );

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    const update = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(update);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <ScrollToAnchor />
      <main className="relative bg-zinc-950 min-h-screen">
        <BackgroundWaves />
        
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="max-w-7xl mx-auto h-full relative opacity-40">
            <div className="absolute left-0 w-[1px] h-full bg-zinc-900 ml-[33.33%] opacity-50" />
            <div className="absolute right-0 w-[1px] h-full bg-zinc-900 mr-[33.33%] opacity-50" />
            <div className="absolute left-0 w-[1px] h-full bg-zinc-900 opacity-50" />
            <div className="absolute right-0 w-[1px] h-full bg-zinc-900 opacity-50" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <Loader onComplete={() => { sessionStorage.setItem('intro', '1'); setLoading(false); }} />
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative z-10"
            >
              <Header />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/project/:id" element={<ProjectDetail />} />
              </Routes>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </Router>
  );
}

