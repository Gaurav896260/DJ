import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Footer } from "../components/landingpage/Footer";

const ProductCard = ({ project, index, variant = "default" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/project/${project.id}`);
  };

  // Different card styles based on variant
  const cardStyles = {
    large: "col-span-2 row-span-2",
    wide: "col-span-2",
    tall: "row-span-2",
    default: "col-span-1"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative cursor-pointer overflow-hidden rounded-3xl shadow-lg transition-all duration-300 hover:shadow-2xl ${cardStyles[variant]}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Background */}
      <div
        className={`absolute inset-0 ${
          project.status === "completed"
            ? "bg-gradient-to-br from-gray-50 to-gray-100"
            : "bg-gradient-to-br from-gray-800 to-gray-900"
        }`}
      />

      {/* Content Container */}
      <div className="relative h-full w-full p-8 flex flex-col">
        {project.status === "completed" ? (
          <>
            {/* Completed Project Card */}
            <div className="flex-1 flex flex-col justify-between">
              {/* Header with status badge */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Completed
                  </span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>

              {/* Project Image */}
              <div className="flex-1 flex items-center justify-center mb-6">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="max-w-full max-h-full object-contain rounded-2xl"
                  animate={{ scale: isHovered ? 1.05 : 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Project Info */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {project.tagline}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white rounded-full text-xs font-medium text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Rating/Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-semibold">4.9</span>
                    <span className="text-gray-400">(1208 Reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hover Effect - Arrow */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-8 right-8"
            >
              <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          </>
        ) : (
          <>
            {/* In-Progress Project Card - Dark Theme */}
            <div className="flex-1 flex flex-col justify-between">
              {/* Header with status badge */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse"></div>
                  <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
                    In Progress
                  </span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-white/70 mb-6">
                  {project.tagline}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs font-medium text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Progress indicator */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>Development Progress</span>
                    <span>75%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-yellow-400"
                      initial={{ width: 0 }}
                      animate={{ width: "75%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              </div>

              {/* Hover Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent pointer-events-none"
              />
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

function Products() {
  const projects = [
    {
      id: "cimet-software",
      title: "Cimet Software Solutions",
      tagline: "Software Solutions That Stand Out.",
      status: "completed",
      image: "/image.png",
      description: "A comprehensive software solution platform",
      technologies: ["React", "Node.js", "MongoDB"],
      features: [
        "Custom software development",
        "Cloud infrastructure",
        "AI integration",
      ],
    },
    {
      id: "healthcare-platform",
      title: "Healthcare Management System",
      tagline: "Modern Healthcare Solutions",
      status: "completed",
      image: "/image.png",
      description: "HIPAA-compliant healthcare management platform",
      technologies: ["React", "Python", "PostgreSQL"],
      features: [
        "Patient management",
        "Appointment scheduling",
        "Medical records",
      ],
    },
    {
      id: "ai-automation",
      title: "AI Automation Suite",
      tagline: "Intelligent Process Automation",
      status: "in-progress",
      description: "AI-powered automation platform for businesses",
      technologies: ["Python", "TensorFlow", "FastAPI"],
      features: [
        "Document processing",
        "Workflow automation",
        "Predictive analytics",
      ],
    },
    {
      id: "fintech-app",
      title: "FinTech Mobile App",
      tagline: "Banking Made Simple",
      status: "completed",
      image: "/image.png",
      description: "Modern mobile banking application",
      technologies: ["React Native", "Node.js", "AWS"],
      features: [
        "Real-time transactions",
        "Budget tracking",
        "Investment portfolio",
      ],
    },
    {
      id: "ecommerce-platform",
      title: "E-Commerce Platform",
      tagline: "Next-Gen Shopping Experience",
      status: "in-progress",
      description: "Scalable e-commerce solution",
      technologies: ["Next.js", "Stripe", "Redis"],
      features: [
        "Multi-vendor support",
        "Real-time inventory",
        "AI recommendations",
      ],
    },
    {
      id: "analytics-dashboard",
      title: "Analytics Dashboard",
      tagline: "Data-Driven Insights",
      status: "completed",
      image: "/image.png",
      description: "Real-time business analytics platform",
      technologies: ["React", "D3.js", "GraphQL"],
      features: [
        "Custom visualizations",
        "Real-time data",
        "Export capabilities",
      ],
    },
  ];

  // Define layout variants for masonry-like grid
  const cardVariants = ["large", "default", "default", "default", "wide", "default"];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <img src="/logo.svg" className="h-8" alt="Logo" />

          <div className="hidden gap-8 font-medium text-gray-700 md:flex">
            <a href="/" className="transition-colors hover:text-gray-900">
              Home
            </a>
            <a href="/products" className="text-gray-900 transition-colors hover:text-gray-900">
              Products
            </a>
            <a href="/#journey" className="transition-colors hover:text-gray-900">
              Journey
            </a>
            <a href="#" className="transition-colors hover:text-gray-900">
              About
            </a>
            <a href="#" className="transition-colors hover:text-gray-900">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="mb-4 text-5xl font-bold text-gray-900 md:text-7xl">
              Our Projects
            </h1>
           </motion.div>
        </div>
      </section>

      {/* Projects Masonry Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="mb-2 text-3xl font-bold text-gray-900">Featured Work</h2>
            <p className="text-gray-600">
              Click on any project to view detailed information
            </p>
          </div>

          {/* Masonry Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]">
            {projects.map((project, index) => (
              <ProductCard
                key={project.id}
                project={project}
                index={index}
                variant={cardVariants[index % cardVariants.length]}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Products;