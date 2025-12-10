import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Code } from "lucide-react";

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Sample project data - Replace with actual data fetching
  const projectsData = {
    "cimet-software": {
      id: "cimet-software",
      title: "Cimet Software Solutions",
      tagline: "Software Solutions That Stand Out.",
      status: "completed",
      image: "/public/image.png",
      heroImage: "/public/image.png",
      description:
        "A comprehensive software solution platform designed to streamline business operations and enhance productivity. Built with modern technologies and scalable architecture.",
      fullDescription: `This project represents a complete overhaul of traditional software solutions, incorporating cutting-edge technologies and user-centric design principles. The platform serves as a central hub for business operations, integrating various tools and services into a cohesive ecosystem.

The solution was developed over 6 months with a dedicated team of engineers, designers, and product managers. We focused on creating an intuitive interface while maintaining powerful backend capabilities that can scale with growing business needs.`,
      technologies: ["React", "Node.js", "MongoDB", "AWS", "Docker", "Kubernetes"],
      features: [
        "Custom software development tailored to client needs",
        "Scalable cloud infrastructure with 99.9% uptime",
        "AI integration for intelligent automation",
        "Real-time analytics and reporting dashboard",
        "Secure authentication and authorization",
        "Comprehensive API documentation",
      ],
      timeline: "January 2024 - June 2024",
      team: "8 Members",
      client: "Cimet Corporation",
      liveUrl: "https://www.cimet.rs",
      githubUrl: "#",
      results: [
        "40% increase in operational efficiency",
        "60% reduction in manual processes",
        "99.9% system uptime achieved",
        "Positive feedback from 95% of users",
      ],
      challenges: [
        "Integrating legacy systems with modern architecture",
        "Ensuring GDPR compliance across all modules",
        "Optimizing performance for large-scale data processing",
      ],
      solutions: [
        "Developed custom middleware for legacy system integration",
        "Implemented comprehensive data encryption and audit logging",
        "Utilized caching strategies and database optimization",
      ],
    },
    "healthcare-platform": {
      id: "healthcare-platform",
      title: "Healthcare Management System",
      tagline: "Modern Healthcare Solutions",
      status: "completed",
      image: "/public/image.png",
      heroImage: "/public/image.png",
      description:
        "HIPAA-compliant healthcare management platform that streamlines patient care, appointment scheduling, and medical record management.",
      fullDescription: `A comprehensive healthcare management system designed to modernize patient care delivery. The platform integrates electronic health records, appointment scheduling, billing, and telemedicine capabilities into a single, user-friendly interface.`,
      technologies: ["React", "Python", "PostgreSQL", "Redis", "Docker", "HIPAA Compliant"],
      features: [
        "Electronic Health Records (EHR) management",
        "Intelligent appointment scheduling system",
        "Secure patient portal with real-time updates",
        "Telemedicine video consultation integration",
        "Automated billing and insurance claims",
        "Prescription management and e-prescribing",
      ],
      timeline: "March 2024 - August 2024",
      team: "10 Members",
      client: "HealthCare Plus",
      liveUrl: "#",
      githubUrl: "#",
      results: [
        "50% reduction in appointment no-shows",
        "30% faster patient check-in process",
        "Improved patient satisfaction scores by 45%",
        "Reduced administrative overhead by 35%",
      ],
      challenges: [
        "Meeting strict HIPAA compliance requirements",
        "Integrating with multiple insurance providers",
        "Ensuring system security and patient data privacy",
      ],
      solutions: [
        "Implemented end-to-end encryption and audit trails",
        "Developed custom API adapters for insurance systems",
        "Regular security audits and penetration testing",
      ],
    },
    "ai-automation": {
      id: "ai-automation",
      title: "AI Automation Suite",
      tagline: "Intelligent Process Automation",
      status: "in-progress",
      description:
        "AI-powered automation platform that streamlines business processes using machine learning and natural language processing.",
      fullDescription: `An innovative automation suite that leverages artificial intelligence to transform manual business processes into intelligent, automated workflows. The platform uses advanced NLP and computer vision to understand and process documents, emails, and other business data.`,
      technologies: ["Python", "TensorFlow", "FastAPI", "Celery", "PostgreSQL", "Redis"],
      features: [
        "Intelligent document processing and extraction",
        "Automated workflow orchestration",
        "Predictive analytics and forecasting",
        "Natural language understanding for emails",
        "Custom model training interface",
        "Real-time monitoring and alerts",
      ],
      timeline: "September 2024 - Present",
      team: "6 Members",
      client: "Enterprise Solutions Inc",
      liveUrl: "#",
      githubUrl: "#",
      results: [
        "70% reduction in document processing time (achieved so far)",
        "Accuracy rate of 95% in data extraction",
        "Currently processing 10,000+ documents daily",
      ],
      challenges: [
        "Training models with limited initial data",
        "Handling diverse document formats and layouts",
        "Ensuring real-time processing at scale",
      ],
      solutions: [
        "Implemented transfer learning from pre-trained models",
        "Developed adaptive layout recognition algorithms",
        "Optimized infrastructure with load balancing",
      ],
    },
    "fintech-app": {
      id: "fintech-app",
      title: "FinTech Mobile App",
      tagline: "Banking Made Simple",
      status: "completed",
      image: "/public/image.png",
      heroImage: "/public/image.png",
      description:
        "Modern mobile banking application with real-time transactions, budget tracking, and investment portfolio management.",
      fullDescription: `A next-generation mobile banking application that brings the power of modern finance to users' fingertips. Built with security and user experience as top priorities, the app offers comprehensive banking features in an intuitive interface.`,
      technologies: ["React Native", "Node.js", "AWS", "PostgreSQL", "Redis", "Plaid API"],
      features: [
        "Real-time transaction processing and notifications",
        "AI-powered budget tracking and insights",
        "Investment portfolio management",
        "Bill payment and money transfer",
        "Biometric authentication",
        "Multi-currency support",
      ],
      timeline: "February 2024 - July 2024",
      team: "9 Members",
      client: "NextGen Bank",
      liveUrl: "#",
      githubUrl: "#",
      results: [
        "100,000+ downloads in first month",
        "4.8-star rating on app stores",
        "Average session time of 8 minutes",
        "25% increase in digital transactions",
      ],
      challenges: [
        "Ensuring PCI-DSS compliance",
        "Optimizing for various device capabilities",
        "Implementing secure offline functionality",
      ],
      solutions: [
        "Partnered with certified payment processors",
        "Developed adaptive performance optimization",
        "Implemented secure local data encryption",
      ],
    },
    "ecommerce-platform": {
      id: "ecommerce-platform",
      title: "E-Commerce Platform",
      tagline: "Next-Gen Shopping Experience",
      status: "in-progress",
      description:
        "Scalable e-commerce solution with multi-vendor support, real-time inventory, and AI-powered product recommendations.",
      fullDescription: `A modern e-commerce platform designed to handle millions of products and thousands of vendors simultaneously. The platform incorporates AI-driven recommendations and real-time inventory management to provide an exceptional shopping experience.`,
      technologies: ["Next.js", "Stripe", "Redis", "PostgreSQL", "Elasticsearch", "AWS"],
      features: [
        "Multi-vendor marketplace support",
        "Real-time inventory synchronization",
        "AI-powered product recommendations",
        "Advanced search with filters",
        "Integrated payment processing",
        "Vendor analytics dashboard",
      ],
      timeline: "October 2024 - Present",
      team: "12 Members",
      client: "Marketplace Co",
      liveUrl: "#",
      githubUrl: "#",
      results: [
        "Supporting 500+ vendors (current)",
        "Processing 5,000+ orders daily",
        "Average recommendation accuracy of 78%",
      ],
      challenges: [
        "Managing complex multi-vendor logistics",
        "Scaling search functionality",
        "Coordinating payment splits among vendors",
      ],
      solutions: [
        "Implemented event-driven architecture",
        "Integrated Elasticsearch for fast search",
        "Developed custom payment orchestration layer",
      ],
    },
    "analytics-dashboard": {
      id: "analytics-dashboard",
      title: "Analytics Dashboard",
      tagline: "Data-Driven Insights",
      status: "completed",
      image: "/public/image.png",
      heroImage: "/public/image.png",
      description:
        "Real-time business analytics platform with custom visualizations and comprehensive reporting capabilities.",
      fullDescription: `An enterprise-grade analytics dashboard that transforms raw business data into actionable insights. The platform features customizable visualizations, real-time data processing, and automated report generation.`,
      technologies: ["React", "D3.js", "GraphQL", "Python", "TimescaleDB", "Kafka"],
      features: [
        "Custom data visualization builder",
        "Real-time data streaming and updates",
        "Automated report scheduling",
        "Advanced filtering and drill-down",
        "Export to multiple formats",
        "Collaborative dashboards",
      ],
      timeline: "April 2024 - September 2024",
      team: "7 Members",
      client: "DataCorp Analytics",
      liveUrl: "#",
      githubUrl: "#",
      results: [
        "Processing 1M+ data points per second",
        "Reduced report generation time by 80%",
        "Improved decision-making speed by 60%",
        "Achieved sub-second dashboard load times",
      ],
      challenges: [
        "Handling large-scale real-time data",
        "Creating performant custom visualizations",
        "Ensuring data accuracy across sources",
      ],
      solutions: [
        "Implemented data aggregation pipelines",
        "Optimized rendering with virtual scrolling",
        "Developed data validation and reconciliation",
      ],
    },
  };

  const project = projectsData[id];

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Project Not Found</h1>
          <button
            onClick={() => navigate("/products")}
            className="text-blue-600 hover:underline"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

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

      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <button
          onClick={() => navigate("/products")}
          className="flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Projects
        </button>
      </div>

      {/* Hero Section */}
      <section className="border-b border-gray-100 bg-gradient-to-b from-white to-gray-50 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: Project Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={`rounded-full px-4 py-1 text-sm font-semibold ${
                    project.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {project.status === "completed" ? "✓ Completed" : "⏳ In Progress"}
                </span>
              </div>

              <h1 className="mb-4 text-5xl font-bold text-gray-900">{project.title}</h1>
              <p className="mb-6 text-xl text-gray-600">{project.tagline}</p>
              <p className="mb-8 text-lg leading-relaxed text-gray-700">
                {project.description}
              </p>

              {/* Quick Stats */}
              <div className="mb-8 grid grid-cols-3 gap-4">
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <Calendar className="mb-2 h-6 w-6 text-blue-600" />
                  <div className="text-sm text-gray-600">Timeline</div>
                  <div className="font-semibold text-gray-900">{project.timeline}</div>
                </div>
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <Users className="mb-2 h-6 w-6 text-blue-600" />
                  <div className="text-sm text-gray-600">Team Size</div>
                  <div className="font-semibold text-gray-900">{project.team}</div>
                </div>
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <Code className="mb-2 h-6 w-6 text-blue-600" />
                  <div className="text-sm text-gray-600">Client</div>
                  <div className="font-semibold text-gray-900">{project.client}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                {project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg"
                  >
                    <ExternalLink className="h-5 w-5" />
                    View Live Project
                  </a>
                )}
                {project.githubUrl !== "#" && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border-2 border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50"
                  >
                    <Github className="h-5 w-5" />
                    View on GitHub
                  </a>
                )}
              </div>
            </motion.div>

            {/* Right: Project Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div
                className={`overflow-hidden rounded-2xl shadow-2xl ${
                  project.status === "completed"
                    ? "bg-gradient-to-br from-blue-600 to-blue-700"
                    : "bg-gradient-to-br from-gray-800 to-gray-900"
                }`}
              >
                {project.heroImage ? (
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-video items-center justify-center p-12 text-white">
                    <div className="text-center">
                      <h3 className="text-3xl font-bold">{project.title}</h3>
                      <p className="mt-2 text-white/80">{project.tagline}</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Description */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-3xl font-bold text-gray-900">Project Overview</h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              {project.fullDescription.split("\n\n").map((paragraph, index) => (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="border-y border-gray-200 bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold text-gray-900">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="rounded-full bg-white px-6 py-3 font-semibold text-gray-800 shadow-sm"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold text-gray-900">Key Features</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {project.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 rounded-lg bg-gray-50 p-4"
                >
                  <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                    ✓
                  </div>
                  <p className="text-gray-800">{feature}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      {project.results && (
        <section className="border-y border-gray-200 bg-gradient-to-b from-blue-50 to-white py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-3xl font-bold text-gray-900">Results & Impact</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {project.results.map((result, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="rounded-lg bg-white p-6 shadow-md"
                  >
                    <div className="mb-2 text-4xl">📈</div>
                    <p className="text-lg font-semibold text-gray-900">{result}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Challenges & Solutions */}
      {project.challenges && project.solutions && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <div className="grid gap-12 lg:grid-cols-2">
                {/* Challenges */}
                <div>
                  <h2 className="mb-6 text-3xl font-bold text-gray-900">Challenges</h2>
                  <div className="space-y-4">
                    {project.challenges.map((challenge, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="mt-1 text-red-500">⚠</div>
                        <p className="text-gray-700">{challenge}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Solutions */}
                <div>
                  <h2 className="mb-6 text-3xl font-bold text-gray-900">Solutions</h2>
                  <div className="space-y-4">
                    {project.solutions.map((solution, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="mt-1 text-green-500">✓</div>
                        <p className="text-gray-700">{solution}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}

export default ProjectDetail;