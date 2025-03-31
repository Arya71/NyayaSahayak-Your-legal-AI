'use client';

import { useState, useEffect } from 'react';
import { FaLanguage, FaCheck } from 'react-icons/fa';

interface LanguageSwitcherProps {
  onLanguageChange?: (language: string) => void;
}

const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' }
];

export default function LanguageSwitcher({ onLanguageChange }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(SUPPORTED_LANGUAGES[0]);

  useEffect(() => {
    // Check if there's a saved language preference
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
      const language = SUPPORTED_LANGUAGES.find(lang => lang.code === savedLanguage);
      if (language) {
        setSelectedLanguage(language);
        if (onLanguageChange) {
          onLanguageChange(language.code);
        }
      }
    }
  }, [onLanguageChange]);

  const handleLanguageSelect = (language: typeof SUPPORTED_LANGUAGES[0]) => {
    setSelectedLanguage(language);
    setIsOpen(false);
    
    // Save preference
    localStorage.setItem('preferredLanguage', language.code);
    
    if (onLanguageChange) {
      onLanguageChange(language.code);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600 focus:outline-none transition-colors p-2 rounded-md hover:bg-gray-100"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <FaLanguage size={20} className="text-indigo-600" />
        <span className="text-sm font-medium hidden md:inline-block">{selectedLanguage.flag} {selectedLanguage.name}</span>
        <span className="text-sm font-medium md:hidden">{selectedLanguage.flag}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
          <div className="py-1" role="menu" aria-orientation="vertical">
            {SUPPORTED_LANGUAGES.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageSelect(language)}
                className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between ${
                  selectedLanguage.code === language.code
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                role="menuitem"
              >
                <span className="flex items-center">
                  <span className="mr-2">{language.flag}</span>
                  {language.name}
                </span>
                {selectedLanguage.code === language.code && (
                  <FaCheck className="text-indigo-600" size={12} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
