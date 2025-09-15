import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, TrendingUp, Heart, Network, Star, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { faker } from '@faker-js/faker';
import type { Testimonial } from '../types';

const generateTestimonials = (count: number, t: (key: string) => string): Testimonial[] => {
  const testimonials: Testimonial[] = [];
  const universities = [
    { name: 'University of Toronto', country: 'Canada' },
    { name: 'University of California, LA', country: 'USA' },
    { name: 'Imperial College London', country: 'Angleterre' },
    { name: 'Sorbonne University', country: 'France' },
    { name: 'University of Malta', country: 'Malte' },
    { name: 'Boğaziçi University', country: 'Turquie' },
    { name: 'Peking University', country: 'Chine' },
    { name: 'Indian Institute of Technology Bombay', country: 'Inde' },
    { name: 'McGill University', country: 'Canada' },
    { name: 'New York University', country: 'USA' },
  ];
  
  faker.seed(123); // for consistent results

  for (let i = 0; i < count; i++) {
    const university = universities[i % universities.length];
    testimonials.push({
      id: i,
      name: faker.person.fullName(),
      university: university.name,
      country: university.country,
      quote: t(`testimonial.quote${i + 1}`),
      avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
    });
  }
  return testimonials;
};


const WhyChooseUs: React.FC = () => {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonialsData = useMemo(() => generateTestimonials(10, t), [t]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, [handleNext]);

  const features = [
    { icon: Award, title: t('why.experience.title'), description: t('why.experience.desc'), stats: t('why.experience.stats'), color: 'from-blue-500 to-blue-600' },
    { icon: TrendingUp, title: t('why.success.title'), description: t('why.success.desc'), stats: t('why.success.stats'), color: 'from-green-500 to-green-600' },
    { icon: Heart, title: t('why.personalized.title'), description: t('why.personalized.desc'), stats: t('why.personalized.stats'), color: 'from-pink-500 to-pink-600' },
    { icon: Network, title: t('why.network.title'), description: t('why.network.desc'), stats: t('why.network.stats'), color: 'from-purple-500 to-purple-600' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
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
            {t('why.title')}
          </h2>
          <div className="flex items-center justify-center space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
            ))}
            <span className="ml-2 text-gray-600 font-medium">{t('why.reviews')}</span>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div className={`text-3xl font-bold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent mb-2`}>
                  {feature.stats}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div className="p-4"><div className="text-4xl font-bold text-emerald-600">500+</div><div className="text-gray-600 mt-1">{t('stats.students')}</div></div>
          <div className="p-4"><div className="text-4xl font-bold text-emerald-600">15M+</div><div className="text-gray-600 mt-1">{t('stats.scholarships')}</div></div>
          <div className="p-4"><div className="text-4xl font-bold text-emerald-600">8</div><div className="text-gray-600 mt-1">{t('stats.countries')}</div></div>
          <div className="p-4"><div className="text-4xl font-bold text-emerald-600">98%</div><div className="text-gray-600 mt-1">{t('stats.satisfaction')}</div></div>
        </motion.div>

        {/* Testimonial Carousel Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gray-50 rounded-2xl p-8 lg:p-12 mt-16 overflow-hidden"
        >
          <div className="flex items-center mb-6">
            <Users className="w-8 h-8 text-emerald-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">{t('testimonials.title')}</h3>
          </div>
          <div className="relative h-64 sm:h-48">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 200 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -200 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <div className="flex flex-col justify-center h-full text-center">
                  <blockquote className="text-lg text-gray-700 mb-4 italic max-w-3xl mx-auto">
                    "{testimonialsData[currentIndex].quote}"
                  </blockquote>
                  <div className="flex items-center justify-center mt-4">
                    <img src={testimonialsData[currentIndex].avatar} alt={testimonialsData[currentIndex].name} className="w-12 h-12 rounded-full object-cover mr-4" />
                    <div>
                      <p className="font-semibold text-gray-900">{testimonialsData[currentIndex].name}</p>
                      <p className="text-gray-600 text-sm">{testimonialsData[currentIndex].university}, {testimonialsData[currentIndex].country}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center items-center mt-6 space-x-4">
            <button onClick={handlePrev} className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition"><ChevronLeft className="w-6 h-6 text-gray-700" /></button>
            <div className="flex space-x-2">
              {testimonialsData.map((_, index) => (
                <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2.5 h-2.5 rounded-full transition ${currentIndex === index ? 'bg-emerald-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}></button>
              ))}
            </div>
            <button onClick={handleNext} className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition"><ChevronRight className="w-6 h-6 text-gray-700" /></button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
