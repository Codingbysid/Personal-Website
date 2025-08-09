import React, { Suspense } from 'react';
import Simple3DBackground from './Simple3DBackground';
import ErrorBoundary from './Safe3D';
import { useThreeToggle } from './ThreeToggle';

const LazyHeroScene = React.lazy(() => import('../three/HeroScene').then(m => ({ default: m.HeroScene })));
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { enabled } = useThreeToggle();
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 overflow-hidden pt-24 md:pt-28 py-20">
      {/* 3D Background (respects global toggle) */}
      <Simple3DBackground />
      {/* Optional 3D Hero Scene - protected and off by default */}
      {enabled && (
        <div className="absolute inset-0 pointer-events-none">
          <ErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <LazyHeroScene />
            </Suspense>
          </ErrorBoundary>
        </div>
      )}
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-indigo-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-400/20 rounded-full blur-xl animate-pulse delay-500"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Profile Image */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 p-1 shadow-2xl"
          >
            <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-4xl font-bold text-gray-600">
              SG
            </div>
          </motion.div>
        </motion.div>

        {/* Main Content */}
        <div className="space-y-6">
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Siddharth
            </span>
          </motion.h1>
          
          <motion.div
            className="text-xl sm:text-2xl lg:text-3xl text-blue-100 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          >
            <span className="block">Computer Science Major</span>
            <span className="block mt-2">Michigan State University</span>
          </motion.div>

          <motion.p
            className="text-lg text-blue-200 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            Passionate about data science, machine learning, and building innovative solutions. 
            I specialize in Python, statistical analysis, and turning complex data into actionable insights.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="flex flex-wrap justify-center gap-8 pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-white">23+</div>
              <div className="text-blue-200 text-sm">GitHub Repositories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">6+</div>
              <div className="text-blue-200 text-sm">Data Science Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">8+</div>
              <div className="text-blue-200 text-sm">Programming Languages</div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
          >
            <Link
              to="/projects"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
            >
              View My Work
              <ArrowDown size={20} />
            </Link>
            
            <a
              href="/Siddharth_Gupta_Resume.pdf"
              download
              className="px-8 py-4 border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
            >
              Download Resume
              <Download size={20} />
            </a>
          </motion.div>

          {/* Social Links - centered and properly spaced */}
          <motion.div
            className="flex justify-center space-x-6 pt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.5 }}
          >
            <a
              href="https://github.com/Codingbysid"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/siddharth-gupta-066385211"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
            >
              <Linkedin size={24} />
            </a>
          </motion.div>
        </div>

        {/* Enhanced spacing for better visual balance */}
        <div className="h-16"></div>
      </div>
    </section>
  );
};

export default Hero;