import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { ThreeToggleButton } from './ThreeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              to="/" 
              className={`text-2xl font-bold transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              Siddharth Gupta
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 text-sm font-medium transition-colors hover:text-blue-600 ${
                    isScrolled ? 'text-gray-700' : 'text-white/90'
                  } ${isActive(item.path) ? 'text-blue-600' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Links + 3D toggle */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://github.com/Codingbysid"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-colors hover:bg-blue-600 hover:text-white ${
                isScrolled ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/siddharth-gupta-066385211"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-colors hover:bg-blue-600 hover:text-white ${
                isScrolled ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:guptasi7@msu.edu"
              className={`p-2 rounded-full transition-colors hover:bg-blue-600 hover:text-white ${
                isScrolled ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              <Mail size={20} />
            </a>
            <div className="ml-2">
              <ThreeToggleButton />
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md transition-colors ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-sm rounded-lg mt-2 shadow-lg">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 text-base font-medium rounded-md w-full text-left transition-colors ${
                    isActive(item.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex justify-center space-x-4 pt-4 border-t border-gray-200">
                <a
                  href="https://github.com/Codingbysid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-700 hover:text-blue-600"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/siddharth-gupta-066385211"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-700 hover:text-blue-600"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:guptasi7@msu.edu"
                  className="p-2 text-gray-700 hover:text-blue-600"
                >
                  <Mail size={20} />
                </a>
                <ThreeToggleButton className="ml-2" />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;