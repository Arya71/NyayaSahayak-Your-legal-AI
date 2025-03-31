'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter, FaBalanceScale, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section with logo and quick links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <FaBalanceScale className="text-indigo-400 mr-2" size={24} />
              <h3 className="text-xl font-serif font-bold text-indigo-400">NyayaSahayak</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Making legal information accessible to everyone in India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">
                <FaGithub size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-indigo-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors flex items-center">
                  <span className="border-b border-transparent hover:border-indigo-400">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/chat" className="text-gray-400 hover:text-white transition-colors flex items-center">
                  <span className="border-b border-transparent hover:border-indigo-400">Legal Assistant</span>
                </Link>
              </li>
              <li>
                <Link href="/templates" className="text-gray-400 hover:text-white transition-colors flex items-center">
                  <span className="border-b border-transparent hover:border-indigo-400">Templates</span>
                </Link>
              </li>
              <li>
                <Link href="/legal-info" className="text-gray-400 hover:text-white transition-colors flex items-center">
                  <span className="border-b border-transparent hover:border-indigo-400">Legal Information</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-indigo-400">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-400">
                <FaEnvelope className="mr-2" />
                <a href="mailto:info@nyayasahayak.org" className="hover:text-white transition-colors">
                  <span className="border-b border-transparent hover:border-indigo-400">info@nyayasahayak.org</span>
                </a>
              </li>
              <li className="flex items-center text-gray-400">
                <FaPhone className="mr-2" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  <span className="border-b border-transparent hover:border-indigo-400">+91 98765 43210</span>
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-indigo-400">Disclaimer</h3>
            <p className="text-gray-400 text-sm">
              The information provided on this website is for general informational purposes only. 
              It is not intended as legal advice and should not be relied upon as such.
            </p>
          </div>
        </div>
        
        {/* Bottom section with copyright */}
        <div className="pt-8 mt-8 border-t border-gray-800 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
          <p> {currentYear} NyayaSahayak. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              <span className="border-b border-transparent hover:border-indigo-400">Privacy Policy</span>
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              <span className="border-b border-transparent hover:border-indigo-400">Terms of Service</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
