'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaFileAlt, FaDownload, FaSearch, FaFilter, FaLanguage, FaTag, FaChevronDown, FaChevronUp } from 'react-icons/fa';

interface Template {
  id: string;
  title: string;
  description: string;
  category: string;
  language: 'English' | 'Hindi' | 'Both';
  popular?: boolean;
}

const templates: Template[] = [
  {
    id: 'police-complaint',
    title: 'Police Complaint',
    description: 'Template for filing a police complaint (FIR) with proper format and essential details.',
    category: 'Criminal',
    language: 'Both',
    popular: true
  },
  {
    id: 'consumer-complaint',
    title: 'Consumer Complaint',
    description: 'Format for filing a complaint with the Consumer Forum regarding defective products or services.',
    category: 'Consumer',
    language: 'Both',
    popular: true
  },
  {
    id: 'rental-agreement',
    title: 'Rental Agreement',
    description: 'Standard rental/lease agreement template with customizable terms and conditions.',
    category: 'Property',
    language: 'Both',
    popular: true
  },
  {
    id: 'will-testament',
    title: 'Will and Testament',
    description: 'Simple will template for documenting the distribution of assets and property.',
    category: 'Personal',
    language: 'Both'
  },
  {
    id: 'employment-contract',
    title: 'Employment Contract',
    description: 'Basic employment agreement outlining terms, responsibilities, and compensation.',
    category: 'Employment',
    language: 'Both'
  },
  {
    id: 'divorce-petition',
    title: 'Divorce Petition',
    description: 'Template for filing a divorce petition under various grounds as per Indian law.',
    category: 'Family',
    language: 'Both'
  },
  {
    id: 'power-of-attorney',
    title: 'Power of Attorney',
    description: 'Document authorizing someone to act on your behalf for legal, financial, or medical matters.',
    category: 'Personal',
    language: 'Both'
  },
  {
    id: 'right-to-information',
    title: 'RTI Application',
    description: 'Format for filing a Right to Information request to government departments.',
    category: 'Administrative',
    language: 'Both',
    popular: true
  }
];

const categories = ['All', 'Criminal', 'Consumer', 'Property', 'Personal', 'Employment', 'Family', 'Administrative'];
const languages = ['All', 'English', 'Hindi', 'Both'];

export default function TemplatesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    
    const matchesLanguage = selectedLanguage === 'All' || 
                           template.language === selectedLanguage || 
                           (selectedLanguage === 'Both' && template.language === 'Both');
    
    return matchesSearch && matchesCategory && matchesLanguage;
  });

  const popularTemplates = templates.filter(template => template.popular);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-xl shadow-xl p-8 mb-10 text-white">
          <h1 className="text-3xl font-bold mb-4">Legal Document Templates</h1>
          <p className="text-lg text-indigo-100 max-w-3xl mb-6">
            Access free, professionally drafted templates for common legal documents. 
            These templates are designed to be easy to understand and customize for your specific needs.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-indigo-300" />
            </div>
            <input
              type="text"
              placeholder="Search templates..."
              className="pl-10 p-4 w-full border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-white/50 bg-indigo-700/50 text-white placeholder-indigo-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        {/* Popular Templates Section */}
        {searchTerm === '' && selectedCategory === 'All' && selectedLanguage === 'All' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Templates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularTemplates.map(template => (
                <div 
                  key={template.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center">
                        <div className="bg-indigo-100 p-3 rounded-full mr-3">
                          <FaFileAlt className="text-indigo-600" size={20} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">{template.title}</h3>
                      </div>
                    </div>
                    <p className="mt-3 text-gray-600 text-sm">{template.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex space-x-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                          {template.category}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {template.language}
                        </span>
                      </div>
                      <Link
                        href={`/templates/${template.id}`}
                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                      >
                        <FaDownload className="mr-1.5" size={14} />
                        Download
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="text-indigo-600 hover:text-indigo-800 focus:outline-none transition-colors"
            >
              {showFilters ? <FaChevronUp /> : <FaChevronDown />}
            </button>
          </div>
          
          {showFilters && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <FaTag className="mr-1.5 text-indigo-500" size={14} />
                  Category
                </label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'All' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <FaLanguage className="mr-1.5 text-indigo-500" size={14} />
                  Language
                </label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value as any)}
                >
                  {languages.map(language => (
                    <option key={language} value={language}>
                      {language === 'All' ? 'All Languages' : language}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
        
        {/* Templates Grid */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              {searchTerm || selectedCategory !== 'All' || selectedLanguage !== 'All' 
                ? 'Search Results' 
                : 'All Templates'}
            </h2>
            <p className="text-gray-500 text-sm">
              {filteredTemplates.length} {filteredTemplates.length === 1 ? 'template' : 'templates'} found
            </p>
          </div>
          
          {filteredTemplates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map(template => (
                <div 
                  key={template.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center">
                        <div className="bg-indigo-100 p-3 rounded-full mr-3">
                          <FaFileAlt className="text-indigo-600" size={20} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">{template.title}</h3>
                      </div>
                    </div>
                    <p className="mt-3 text-gray-600 text-sm">{template.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex space-x-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                          {template.category}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {template.language}
                        </span>
                      </div>
                      <Link
                        href={`/templates/${template.id}`}
                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                      >
                        <FaDownload className="mr-1.5" size={14} />
                        Download
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <FaSearch className="mx-auto text-gray-400 mb-4" size={40} />
              <p className="text-gray-500 text-lg mb-4">No templates found matching your criteria.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedLanguage('All');
                }}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 transition-colors"
              >
                <FaFilter className="mr-1.5" size={14} />
                Reset Filters
              </button>
            </div>
          )}
        </div>
        
        {/* Disclaimer */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Disclaimer</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  These templates are provided for informational purposes only and do not constitute legal advice.
                  While we strive to keep these templates up-to-date with current laws, we recommend consulting with
                  a qualified attorney before finalizing any legal document.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
