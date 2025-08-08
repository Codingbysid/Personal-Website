import React from 'react';
import { motion } from 'framer-motion';

interface EnhancedSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  title?: string;
  subtitle?: string;
  background?: 'light' | 'dark' | 'gradient';
}

const EnhancedSection: React.FC<EnhancedSectionProps> = ({
  children,
  className = '',
  id,
  title,
  subtitle,
  background = 'light'
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const getBackgroundClass = () => {
    switch (background) {
      case 'dark':
        return 'bg-gray-900 text-white';
      case 'gradient':
        return 'bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50';
      default:
        return 'bg-white text-gray-900';
    }
  };

  return (
    <section id={id} className={`py-20 ${getBackgroundClass()} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            {title && (
              <motion.h2
                variants={itemVariants}
                className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p
                variants={itemVariants}
                className="text-xl text-gray-600 max-w-3xl mx-auto"
              >
                {subtitle}
              </motion.p>
            )}
            <motion.div
              variants={itemVariants}
              className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-6"
            ></motion.div>
          </motion.div>
        )}
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default EnhancedSection;
