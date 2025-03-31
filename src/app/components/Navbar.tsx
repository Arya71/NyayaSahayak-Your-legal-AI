'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaBalanceScale, FaHome, FaComments, FaFileAlt, FaInfoCircle, FaFileUpload, FaChartLine, FaFileSignature, FaRobot, FaCalculator, FaMapMarkerAlt } from 'react-icons/fa';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aiToolsOpen, setAiToolsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleAiTools = () => {
    setAiToolsOpen(!aiToolsOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-indigo-900 shadow-lg' : 'bg-indigo-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 font-bold text-xl text-white flex items-center">
              <FaBalanceScale className="mr-2" />
              <span className="font-serif">NyayaSahayak</span>
            </Link>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link 
                  href="/" 
                  className="px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-indigo-700 hover:text-white flex items-center transition-colors"
                >
                  <FaHome className="mr-1.5" />
                  Home
                </Link>
                <Link 
                  href="/chat" 
                  className="px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-indigo-700 hover:text-white flex items-center transition-colors"
                >
                  <FaComments className="mr-1.5" />
                  Legal Assistant
                </Link>

                {/* AI Tools Dropdown */}
                <div className="relative">
                  <button
                    onClick={toggleAiTools}
                    className="px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-indigo-700 hover:text-white flex items-center transition-colors"
                  >
                    <FaRobot className="mr-1.5" />
                    AI Tools
                    <svg className={`ml-1 h-4 w-4 transition-transform ${aiToolsOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  {aiToolsOpen && (
                    <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                      <div className="py-1" role="menu" aria-orientation="vertical">
                        <Link 
                          href="/document-analysis" 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-100 flex items-center"
                        >
                          <FaFileUpload className="mr-2 text-indigo-600" />
                          Document Analysis
                        </Link>
                        <Link 
                          href="/case-predictor" 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-100 flex items-center"
                        >
                          <FaChartLine className="mr-2 text-indigo-600" />
                          Case Predictor
                        </Link>
                        <Link 
                          href="/form-generator" 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-100 flex items-center"
                        >
                          <FaFileSignature className="mr-2 text-indigo-600" />
                          Form Generator
                        </Link>
                        <Link 
                          href="/fee-calculator" 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-100 flex items-center"
                        >
                          <FaCalculator className="mr-2 text-indigo-600" />
                          Fee Calculator
                        </Link>
                        <Link 
                          href="/court-locator" 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-100 flex items-center"
                        >
                          <FaMapMarkerAlt className="mr-2 text-indigo-600" />
                          Court Locator
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                <Link 
                  href="/templates" 
                  className="px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-indigo-700 hover:text-white flex items-center transition-colors"
                >
                  <FaFileAlt className="mr-1.5" />
                  Templates
                </Link>
                <Link 
                  href="/legal-info" 
                  className="px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-indigo-700 hover:text-white flex items-center transition-colors"
                >
                  <FaInfoCircle className="mr-1.5" />
                  Legal Information
                </Link>
              </div>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <div className="mr-2">
              <LanguageSwitcher />
            </div>
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-white hover:bg-indigo-700 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-indigo-800">
          <Link 
            href="/" 
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
            onClick={toggleMenu}
          >
            <FaHome className="mr-2" />
            Home
          </Link>
          <Link 
            href="/chat" 
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
            onClick={toggleMenu}
          >
            <FaComments className="mr-2" />
            Legal Assistant
          </Link>
          
          {/* Mobile AI Tools Dropdown */}
          <div>
            <button
              onClick={toggleAiTools}
              className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center justify-between"
            >
              <div className="flex items-center">
                <FaRobot className="mr-2" />
                AI Tools
              </div>
              <svg className={`h-4 w-4 transition-transform ${aiToolsOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            
            {aiToolsOpen && (
              <div className="pl-6 space-y-1 mt-1">
                <Link 
                  href="/document-analysis" 
                  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
                  onClick={toggleMenu}
                >
                  <FaFileUpload className="mr-2" />
                  Document Analysis
                </Link>
                <Link 
                  href="/case-predictor" 
                  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
                  onClick={toggleMenu}
                >
                  <FaChartLine className="mr-2" />
                  Case Predictor
                </Link>
                <Link 
                  href="/form-generator" 
                  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
                  onClick={toggleMenu}
                >
                  <FaFileSignature className="mr-2" />
                  Form Generator
                </Link>
                <Link 
                  href="/fee-calculator" 
                  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
                  onClick={toggleMenu}
                >
                  <FaCalculator className="mr-2" />
                  Fee Calculator
                </Link>
                <Link 
                  href="/court-locator" 
                  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
                  onClick={toggleMenu}
                >
                  <FaMapMarkerAlt className="mr-2" />
                  Court Locator
                </Link>
              </div>
            )}
          </div>
          
          <Link 
            href="/templates" 
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
            onClick={toggleMenu}
          >
            <FaFileAlt className="mr-2" />
            Templates
          </Link>
          <Link 
            href="/legal-info" 
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-indigo-700 flex items-center"
            onClick={toggleMenu}
          >
            <FaInfoCircle className="mr-2" />
            Legal Information
          </Link>
        </div>
      </div>
      
      {/* Language Switcher (Desktop) */}
      <div className="hidden md:block absolute right-4 top-1/2 transform -translate-y-1/2">
        <LanguageSwitcher />
      </div>
    </nav>
  );
};

export default Navbar;
