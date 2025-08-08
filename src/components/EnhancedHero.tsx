import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Simple3DBackground from './Simple3DBackground';

const EnhancedHero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Simple 3D Background */}
      <Simple3DBackground />
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 z-10"></div>

      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Profile Image with enhanced styling */}
          <motion.div variants={itemVariants} className="mb-12">
            <div className="relative">
              <motion.div
                variants={floatingVariants}
                animate="animate"
                className="w-40 h-40 mx-auto rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 p-2 shadow-2xl"
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center text-6xl font-bold text-white border-4 border-white/20">
                  SG
                </div>
              </motion.div>
              
              {/* Floating elements around profile */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-indigo-500 rounded-full opacity-60 animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-purple-500 rounded-full opacity-60 animate-pulse delay-500"></div>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Siddharth
              </span>
            </h1>
            
            <div className="text-2xl sm:text-3xl lg:text-4xl text-blue-100 font-light">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="block"
              >
                Computer Science Major
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="block mt-2"
              >
                Michigan State University
              </motion.span>
            </div>

            <motion.p
              variants={itemVariants}
              className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed"
            >
              Passionate about data science, machine learning, and building innovative solutions. 
              I specialize in Python, statistical analysis, and turning complex data into actionable insights.
            </motion.p>

            {/* Enhanced Stats */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-8 pt-8"
            >
              <div className="text-center group">
                <div className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">23+</div>
                <div className="text-blue-200 text-sm">GitHub Repositories</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">6+</div>
                <div className="text-blue-200 text-sm">Data Science Projects</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">8+</div>
                <div className="text-blue-200 text-sm">Programming Languages</div>
              </div>
            </motion.div>

            {/* Enhanced CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12"
            >
              <Link
                to="/projects"
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">View My Work</span>
                <ChevronRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
              <a
                href="/Siddharth_Gupta_Resume.pdf"
                download
                className="group relative px-8 py-4 border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white font-semibold rounded-xl shadow-2xl hover:shadow-blue-400/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Download Resume</span>
                <Download size={20} className="relative z-10 group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            </motion.div>

            {/* Enhanced Social Links - centered and properly spaced */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center space-x-8 pt-12"
            >
              <motion.a
                href="https://github.com/Codingbysid"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={28} className="text-white group-hover:text-blue-400 transition-colors" />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/siddharth-gupta"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={28} className="text-white group-hover:text-blue-400 transition-colors" />
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Enhanced spacing for better visual balance */}
        <div className="h-20"></div>
      </div>
    </section>
  );
};

export default EnhancedHero;
