import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, FileText, DollarSign, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ProgramSection: React.FC = () => {
  const { t } = useLanguage();

  const countries = [
    { name: 'États-Unis', code: 'us' },
    { name: 'Canada', code: 'ca' },
    { name: 'Angleterre', code: 'gb' },
    { name: 'France', code: 'fr' },
    { name: 'Malte', code: 'mt' },
    { name: 'Turquie', code: 'tr' },
    { name: 'Chine', code: 'cn' },
    { name: 'Inde', code: 'in' },
  ];

  const programFeatures = [
    {
      icon: Users,
      title: t('program.advice.title'),
      description: t('program.advice.desc'),
      color: 'bg-blue-500'
    },
    {
      icon: FileText,
      title: t('program.documents.title'),
      description: t('program.documents.desc'),
      color: 'bg-purple-500'
    },
    {
      icon: DollarSign,
      title: t('program.financing.title'),
      description: t('program.financing.desc'),
      color: 'bg-orange-500'
    }
  ];

  return (
    <section id="program" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            {t('program.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('program.subtitle')}
          </p>
        </motion.div>

        {/* Available Scholarships */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Globe className="w-8 h-8 text-emerald-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">{t('program.scholarships.title')}</h3>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {countries.map((country, index) => (
                <motion.div
                  key={country.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center p-4 bg-gray-100 rounded-lg hover:bg-emerald-50 transition-all duration-200"
                >
                  <img 
                    src={`https://flagcdn.com/w40/${country.code}.png`}
                    srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                    width="40"
                    height="30"
                    alt={`Drapeau de ${country.name}`}
                    className="w-10 h-auto mx-auto mb-2 rounded shadow-sm"
                  />
                  <p className="text-sm font-medium text-gray-700">{country.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Program Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {programFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300"
            >
              <div className={`w-16 h-16 ${feature.color} rounded-lg flex items-center justify-center mb-6`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 bg-emerald-600 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">{t('program.benefits.title')}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              t('program.benefit1'),
              t('program.benefit2'),
              t('program.benefit3'),
              t('program.benefit4')
            ].map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-3"
              >
                <CheckCircle className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                <span className="font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramSection;
