import * as React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import appLogo from '../../assets/purple name logo.svg';

const Footer = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <footer
      ref={ref}
      className={`bg-[#1C1C1C] text-gray-300 py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-20 ${className}`}
      {...props}
    >
      <div className="max-w-7xl mx-auto">

        {/* Large Animated Text */}
        <div className="mb-8 md:mb-12 overflow-hidden group relative h-[8rem] sm:h-[10rem] md:h-[14rem] lg:h-[18rem] xl:h-[22rem] flex items-center">
          {/* Original text - GetMax */}
          <h2 className="absolute inset-0 flex items-center text-[5rem] sm:text-[8rem] md:text-[12rem] lg:text-[16rem] xl:text-[20rem] font-bold text-white leading-none tracking-tighter transition-all duration-700 ease-out group-hover:opacity-0 group-hover:-translate-y-12">
            GetMax
          </h2>

          {/* Hover text - Try it now */}
          <h2 className="absolute inset-0 flex items-center text-[3.5rem] sm:text-[5.5rem] md:text-[8rem] lg:text-[11rem] xl:text-[14rem] font-bold text-white leading-none tracking-tighter opacity-0 translate-y-12 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:translate-y-0">
            Try it now
          </h2>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8 md:mb-10" />

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-8">
          
          {/* Left: Logo and Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <Link to="/" className="inline-flex items-center group/logo">
              <img 
                src={appLogo} 
                alt="GetMax Logo" 
                className="h-5 sm:h-6 w-auto brightness-0 invert opacity-50 group-hover/logo:opacity-100 transition-all duration-300" 
              />
            </Link>
            <span className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
              © {new Date().getFullYear()} GetMax. All rights reserved.
            </span>
          </div>

          {/* Right: Links and Social Media */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            
            {/* Privacy Link */}
            <Link 
              to="/privacy" 
              className="text-sm text-gray-400 hover:text-white transition-colors duration-300 relative group/link"
            >
              Privacy Policy
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover/link:w-full" />
            </Link>
            
            {/* Social Media Icons */}
            <div className="flex items-center gap-4">

              {/* Twitter/X */}
              <motion.a 
                href="https://x.com/_Gauravshukla_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors duration-300 transform hover:scale-110"
                aria-label="Twitter"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-9 h-9 rounded-full bg-gray-800/50 hover:bg-gray-700/50 flex items-center justify-center transition-all duration-300">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </div>
              </motion.a>

              {/* LinkedIn */}
              <motion.a 
                href="https://www.linkedin.com/in/sriram-raghavan-getmax/?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors duration-300 transform hover:scale-110"
                aria-label="LinkedIn"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-9 h-9 rounded-full bg-gray-800/50 hover:bg-gray-700/50 flex items-center justify-center transition-all duration-300">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
              </motion.a>

              {/* GitHub */}
              <motion.a 
                href="https://github.com/Gaurav896260" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors duration-300 transform hover:scale-110"
                aria-label="GitHub"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-9 h-9 rounded-full bg-gray-800/50 hover:bg-gray-700/50 flex items-center justify-center transition-all duration-300">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
                  </svg>
                </div>
              </motion.a>
            </div>
          </div>
        </div>

        {/* Mobile-friendly version info */}
        <div className="mt-8 text-center lg:hidden">
          <p className="text-xs text-gray-600">
            Designed & Built with ❤️ in India
          </p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export { Footer };