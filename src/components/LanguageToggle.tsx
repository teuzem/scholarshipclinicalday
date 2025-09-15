import React from 'react';
import { motion } from 'framer-motion';
import { Languages } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageToggle: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <motion.button
      onClick={toggleLanguage}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed top-24 right-4 z-40 bg-white shadow-lg rounded-full p-3 text-emerald-600 hover:text-emerald-700 transition-colors border border-emerald-100"
      title={`Switch to ${language === 'fr' ? 'English' : 'Français'}`}
    >
      <div className="flex items-center space-x-2">
        <Languages className="w-5 h-5" />
        <span className="font-medium text-sm">
          {language === 'fr' ? 'EN' : 'FR'}
        </span>
      </div>
    </motion.button>
  );
};

export default LanguageToggle;
