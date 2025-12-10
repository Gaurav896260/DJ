import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Lenis from '@studio-freight/lenis';
import Product from '../components/landingpage/Products.jsx';
import { Footer } from "../components/landingpage/Footer.jsx";
import { Timeline } from '../components/ui/timeline.jsx';
import { Sparkles, Zap, Award, Brain } from 'lucide-react';
import Threads from '../components/ui/Threads.jsx';


// -------------------------------------
// TextRotate Component
// -------------------------------------
const TextRotate = ({
  texts,
  rotationInterval = 2000,
  initial = { y: "100%", opacity: 0 },
  animate = { y: 0, opacity: 1 },
  exit = { y: "-120%", opacity: 0 },
  staggerDuration = 0,
  staggerFrom = "first",
  transition = { type: "spring", damping: 25, stiffness: 300 },
  mainClassName = "",
  splitLevelClassName = "",
  elementLevelClassName = "",
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const splitChars = (text) => {
    if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
      const seg = new Intl.Segmenter("en", { granularity: "grapheme" });
      return Array.from(seg.segment(text), ({ segment }) => segment);
    }
    return Array.from(text);
  };

  const getElements = () => {
    const current = texts[currentTextIndex];
    return current.split(" ").map((word, i, arr) => ({
      characters: splitChars(word),
      needsSpace: i !== arr.length - 1,
    }));
  };

  const staggerDelay = (index, total) => {
    if (staggerFrom === "first") return index * staggerDuration;
    if (staggerFrom === "last") return (total - 1 - index) * staggerDuration;
    if (staggerFrom === "center") {
      const center = Math.floor(total / 2);
      return Math.abs(center - index) * staggerDuration;
    }
    return Math.abs(staggerFrom - index) * staggerDuration;
  };

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);

    return () => clearInterval(id);
  }, [texts.length, rotationInterval]);

  const elements = getElements();

  return (
    <motion.span
      className={`flex flex-wrap whitespace-pre-wrap ${mainClassName}`}
      layout
      transition={transition}
    >
      <span className="sr-only">{texts[currentTextIndex]}</span>

      <motion.div key={currentTextIndex} className="flex flex-wrap" layout>
        {elements.map((wordObj, wordIndex, arr) => {
          const prevCount = arr
            .slice(0, wordIndex)
            .reduce((sum, w) => sum + w.characters.length, 0);

          const totalChars = arr.reduce(
            (sum, w) => sum + w.characters.length,
            0
          );

          return (
            <span key={wordIndex} className={`inline-flex ${splitLevelClassName}`}>
              {wordObj.characters.map((char, charIndex) => (
                <motion.span
                  key={charIndex}
                  initial={initial}
                  animate={animate}
                  exit={exit}
                  transition={{
                    ...transition,
                    delay: staggerDelay(prevCount + charIndex, totalChars),
                  }}
                  className={`inline-block ${elementLevelClassName}`}
                >
                  {char}
                </motion.span>
              ))}
              {wordObj.needsSpace && <span> </span>}
            </span>
          );
        })}
      </motion.div>
    </motion.span>
  );
};

// -------------------------------------
// Timeline Data
// -------------------------------------
const timelineData = [
  {
    title: "2024",
    content: (
      <div>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
          Launched GetMax healthcare platform with full HIPAA compliance and AI-powered automation.
          Delivered 12+ enterprise projects across healthcare, fintech, and SaaS sectors.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-gradient-to-br from-blue-50 to-indigo-100 p-6 h-32 flex flex-col justify-center">
            <Sparkles className="w-8 h-8 text-indigo-600 mb-2" />
            <p className="text-sm font-semibold text-gray-800">50+ Projects</p>
            <p className="text-xs text-gray-600">Successfully delivered</p>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-emerald-50 to-teal-100 p-6 h-32 flex flex-col justify-center">
            <Zap className="w-8 h-8 text-teal-600 mb-2" />
            <p className="text-sm font-semibold text-gray-800">99.9% Uptime</p>
            <p className="text-xs text-gray-600">System reliability</p>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-violet-50 to-purple-100 p-6 h-32 flex flex-col justify-center">
            <Brain className="w-8 h-8 text-purple-600 mb-2" />
            <p className="text-sm font-semibold text-gray-800">AI-Powered</p>
            <p className="text-xs text-gray-600">Smart automation</p>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-amber-50 to-orange-100 p-6 h-32 flex flex-col justify-center">
            <Award className="w-8 h-8 text-orange-600 mb-2" />
            <p className="text-sm font-semibold text-gray-800">HIPAA Ready</p>
            <p className="text-xs text-gray-600">Healthcare certified</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "2023",
    content: (
      <div>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
          Expanded service offerings to include AI automation and cloud infrastructure.
          Built strategic partnerships with leading healthcare providers.
        </p>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
          Established robust development processes and quality assurance protocols
          that set new industry standards for healthcare software.
        </p>
        <div className="space-y-3">
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ Expanded to 5 new healthcare markets
          </div>
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ Launched AI document processing
          </div>
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ Achieved SOC 2 Type II certification
          </div>
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ Built enterprise API platform
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Key Milestones",
    content: (
      <div>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
          Major achievements and continuous innovation in healthcare technology
        </p>
        <div className="mb-8 space-y-2">
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ HIPAA Compliance Certification
          </div>
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ AI-Powered Document Processing
          </div>
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ Real-time Healthcare Analytics Platform
          </div>
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ Automated Claim Processing System
          </div>
          <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
            ✅ Multi-tenant SaaS Infrastructure
          </div>
        </div>
      </div>
    ),
  },
];

// -------------------------------------
// Landing Page
// -------------------------------------

function LandingPage() {
  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <img src="/logo.svg" className="h-8" alt="Logo" />

          <div className="hidden md:flex gap-8 text-gray-700 font-medium">
            <a href="#home" className="hover:text-gray-900 transition-colors">Home</a>
            <a href="#products" className="hover:text-gray-900 transition-colors">Products</a>
            <a href="/connects" className="hover:text-gray-900 transition-colors">Connects</a>
            <a href="#journey" className="hover:text-gray-900 transition-colors">Journey</a>
            <a href="#" className="hover:text-gray-900 transition-colors">About</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO with Threads Background */}
      <section id="home" className="relative min-h-screen flex items-center justify-center">
        {/* Threads Background - Full Width */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          <Threads
            color={[0, 0, 0]}
            amplitude={1.5}
            distance={0.3}
            enableMouseInteraction={true}
          />
        </div>

        {/* Hero Content - Original Layout */}
        <div className="container mx-auto px-4 pt-4 pb-28 relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Top Line */}
            <motion.h2
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-4xl mb-4 flex items-center gap-2 whitespace-nowrap"
            >
              <span className="flex items-center gap-2">
                At
                <img
                  src="/purple name logo.svg"
                  alt="GetMax"
                  className="h-7 md:h-10"
                  style={{ marginBottom: "-8px" }}
                />
                , <span className="relative -top-[2px]">We</span>
              </span>
            </motion.h2>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl sm:text-6xl md:text-8xl font-bold text-gray-900 leading-tight"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <motion.span>Make healthcare</motion.span>

                <TextRotate
                  texts={[
                    "clinical-ready",
                    "HIPAA-secure",
                    "patient-focused",
                    "practice-ready",
                    "care-optimized",
                    "workload-free",
                    "reliable",
                  ]}
                  mainClassName="text-white px-5 md:px-6 py-3 md:py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-4xl sm:text-5xl md:text-6xl shadow-xl"
                  staggerFrom="last"
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden pb-1"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                />
              </div>
            </motion.h1>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section id="products">
        <Product />
      </section>

      {/* TIMELINE / JOURNEY SECTION */}
      <section id="journey" className="bg-gradient-to-b from-white to-gray-50">
        <Timeline data={timelineData} />
      </section>
      <Footer />

    </div>
  );
}

export default LandingPage;