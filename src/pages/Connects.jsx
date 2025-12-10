import { motion } from "framer-motion";
import { WorldMap } from "../components/ui/map";
import { AnimatedHikeCard } from "../components/ui/animated-card";
import { Timeline } from "../components/ui/timeline";
import { Footer } from "../components/landingpage/Footer";
import { MapPin, Calendar, Building2 } from "lucide-react";

function Connects() {
  const handlePartnerClick = () => {
    window.open('https://www.revifyrcm.com', '_blank');
  };

  // REAL DATA: Chennai to Los Angeles
  const connections = [
    {
      start: {
        lat: 13.0827,
        lng: 80.2707,
        label: "Chennai"
      },
      end: {
        lat: 34.0522,
        lng: -118.2437,
        label: "Los Angeles"
      },
    },
  ];

  // REAL DATA: Timeline
  const timelineData = [
    {
      title: "2024",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Started partnership with RevifyRCM to deliver healthcare revenue cycle management solutions.
          </p>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal">
            Focus on building innovative technology for healthcare providers across the United States.
          </p>
        </div>
      ),
    },
  ];

  // Partner card data - REAL ONLY
  const partnerStats = [
    {
      icon: <Calendar className="h-4 w-4" />,
      label: "6+ Months"
    },
    {
      icon: <MapPin className="h-4 w-4" />,
      label: "Los Angeles, CA"
    },
    {
      icon: <Building2 className="h-4 w-4" />,
      label: "Healthcare RCM"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <img src="/logo.svg" className="h-8" alt="Logo" />

          <div className="hidden gap-8 font-medium text-gray-700 md:flex">
            <a href="/" className="transition-colors hover:text-gray-900">
              Home
            </a>
            <a href="/products" className="transition-colors hover:text-gray-900">
              Products
            </a>
            <a href="/connects" className="text-gray-900">
              Connects
            </a>
            <a href="/#journey" className="transition-colors hover:text-gray-900">
              Journey
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Minimal */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                Global Partnership
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                Chennai → Los Angeles
              </p>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Collaborating with RevifyRCM to deliver healthcare revenue cycle management solutions
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section - Dark Theme */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-white mb-4">
                Cross-Continental Collaboration
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Bridging expertise from India and the United States
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <WorldMap
                dots={connections}
                lineColor="#6366f1"
                showLabels={true}
                animationDuration={3}
                loop={true}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner Section - Using AnimatedHikeCard */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Partner
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Healthcare revenue cycle management excellence
            </p>
          </motion.div>

          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <AnimatedHikeCard
                title="RevifyRCM"
                description="Transforming healthcare revenue cycle management through innovative technology and expert services. Building solutions that maximize revenue and minimize administrative burden."
                stats={partnerStats}
                onClick={handlePartnerClick}
                className="border-2 hover:border-indigo-300"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section - REAL DATA */}
      <section className="bg-white">
        <Timeline data={timelineData} />
      </section>

      <Footer />
    </div>
  );
}

export default Connects;