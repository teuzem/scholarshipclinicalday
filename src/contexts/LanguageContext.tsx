import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextType {
  language: 'fr' | 'en';
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fr: {
    // Meta SEO
    'meta.title': "Go2skul | Bourses d'Études au Cameroun 2025 - Consultation Gratuite",
    'meta.description': "Participez à notre Journée Clinique des Bourses ! Go2skul vous offre une consultation gratuite et personnalisée pour décrocher votre admission et bourse d'études à l'étranger (USA, Canada, etc.). Places limitées, inscrivez-vous !",
    
    // Header
    'nav.about': 'À Propos',
    'nav.program': 'Programme',
    'nav.registration': 'Inscription',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Journée Clinique des Bourses : Votre Passeport Pour Étudier à l\'Étranger',
    'hero.subtitle': 'Consultation 100% Gratuite et Personnalisée',
    'hero.date': 'Samedi 11 Octobre 2025',
    'hero.location': 'Montée Jouvence, face station Camoco',
    'hero.cta': 'Je m\'inscris gratuitement',
    'hero.limited': 'Places limitées ! Ne manquez pas cette opportunité unique',
    'hero.time': '09h00 - 17h00',
    
    // Program Section
    'program.title': 'Un Programme Conçu Pour Votre Réussite',
    'program.subtitle': 'Découvrez notre approche personnalisée pour maximiser vos chances d\'admission',
    'program.scholarships.title': 'Bourses Disponibles',
    'program.advice.title': 'Conseils Personnalisés',
    'program.advice.desc': 'Selon votre profil académique et vos objectifs',
    'program.documents.title': 'Aide à la Rédaction',
    'program.documents.desc': 'Dossiers d\'admission optimisés',
    'program.financing.title': 'Stratégies de Financement',
    'program.financing.desc': 'Solutions pour tous les budgets',
    'program.benefits.title': 'Ce que vous obtiendrez :',
    'program.benefit1': 'Évaluation gratuite de votre profil',
    'program.benefit2': 'Liste des bourses adaptées',
    'program.benefit3': 'Calendrier personnalisé',
    'program.benefit4': 'Suivi post-consultation',

    // Why Choose Us
    'why.title': 'Pourquoi Choisir Go2Skul ?',
    'why.reviews': '4.9/5 - 500+ avis clients',
    'why.experience.title': 'Expertise Reconnue',
    'why.experience.desc': 'Des années d\'expérience dans l\'orientation académique internationale',
    'why.experience.stats': '5+ années',
    'why.success.title': 'Taux de Réussite Élevé',
    'why.success.desc': '85% de nos étudiants décrochent leur bourse d\'études',
    'why.success.stats': '85%',
    'why.personalized.title': 'Accompagnement Personnalisé',
    'why.personalized.desc': 'Suivi individuel de A à Z jusqu\'à votre départ',
    'why.personalized.stats': '1-on-1',
    'why.network.title': 'Réseau International',
    'why.network.desc': 'Partenariats avec plus de 200 universités mondiales',
    'why.network.stats': '200+',
    'stats.students': 'Étudiants accompagnés',
    'stats.scholarships': 'FCFA en bourses obtenues',
    'stats.countries': 'Pays partenaires',
    'stats.satisfaction': 'Taux de satisfaction',
    'testimonials.title': 'Ce que nos étudiants disent',
    'testimonial.quote1': "Grâce à Go2skul, j'ai obtenu une bourse complète pour étudier en informatique au Canada. Leur accompagnement a été exceptionnel !",
    'testimonial.quote2': "Le processus de visa semblait intimidant, mais l'équipe de Go2skul l'a rendu si simple. Je suis maintenant à Londres !",
    'testimonial.quote3': "Je ne savais pas par où commencer. Go2skul m'a fourni une feuille de route claire et m'a aidé à chaque étape.",
    'testimonial.quote4': "Un service incroyable ! Ils ont trouvé une bourse en Turquie qui correspondait parfaitement à mon profil.",
    'testimonial.quote5': "L'accompagnement personnalisé fait toute la différence. Je me suis senti soutenu tout au long du processus.",
    'testimonial.quote6': "J'étudie maintenant le commerce en France, un rêve devenu réalité grâce à Go2skul.",
    'testimonial.quote7': "Leur expertise est inégalée. Ils connaissent les tenants et les aboutissants des admissions internationales.",
    'testimonial.quote8': "Je recommande vivement Go2skul à tous ceux qui souhaitent étudier à l'étranger. Professionnels et efficaces.",
    'testimonial.quote9': "De la recherche d'université à l'installation en Chine, ils ont été là pour moi.",
    'testimonial.quote10': "Mon conseiller Go2skul a été plus qu'un guide, un véritable mentor. Merci pour tout !",

    // Registration Form
    'form.title': 'Inscrivez-vous Maintenant, les Places sont Limitées !',
    'form.subtitle': 'Remplissez ce formulaire pour réserver votre place à la consultation gratuite',
    'form.contact.info': 'Informations de Contact',
    'form.limited.title': '⚡ Places Limitées !',
    'form.limited.desc': 'Ne manquez pas cette opportunité unique. Seulement 50 places disponibles pour cette consultation gratuite.',
    'form.limited.status': 'Inscription en cours...',
    'form.firstname': 'Prénom',
    'form.lastname': 'Nom',
    'form.email': 'Email',
    'form.phone': 'Téléphone',
    'form.phone.placeholder': '+237 6XX XXX XXX',
    'form.city': 'Ville/Pays',
    'form.city.placeholder': 'ex: Yaoundé, Cameroun',
    'form.level': 'Niveau d\'études actuel',
    'form.select': 'Sélectionnez...',
    'form.level.option1': 'Lycée/Baccalauréat',
    'form.level.option2': 'BTS/DUT',
    'form.level.option3': 'Licence/Bachelor',
    'form.level.option4': 'Master',
    'form.level.option5': 'Doctorat',
    'form.level.option6': 'Autre',
    'form.field': 'Domaine d\'études souhaité',
    'form.field.option1': 'Informatique/IT',
    'form.field.option2': 'Ingénierie',
    'form.field.option3': 'Business/Management',
    'form.field.option4': 'Médecine/Santé',
    'form.field.option5': 'Sciences',
    'form.field.option6': 'Arts/Design',
    'form.field.option7': 'Droit',
    'form.field.option8': 'Éducation',
    'form.field.option9': 'Autre',
    'form.countries': 'Pays de destination (choix multiples)',
    'form.howheard': 'Comment avez-vous entendu parler de cet événement ?',
    'form.howheard.option1': 'Réseaux sociaux',
    'form.howheard.option2': 'Amis/Famille',
    'form.howheard.option3': 'Site web',
    'form.howheard.option4': 'Publicité',
    'form.howheard.option5': 'Événement précédent',
    'form.howheard.option6': 'Autre',
    'form.submit': 'Je confirme ma participation',
    'form.submitting': 'Inscription en cours...',
    'form.success.title': 'Inscription Réussie !',
    'form.success.message': 'Voici un résumé de votre inscription. Vous pouvez le télécharger ci-dessous. Cliquez sur le bouton pour rejoindre notre groupe WhatsApp exclusif.',
    'form.download.pdf': 'Télécharger en PDF',
    'form.download.word': 'Télécharger en Word',
    'form.join.whatsapp': 'Rejoindre le groupe WhatsApp',
    'form.error': 'Erreur lors de l\'inscription. Veuillez réessayer.',
    'form.summary.title': 'Résumé de votre Inscription',
    
    // Footer
    'footer.brand.desc': "Votre partenaire de confiance pour réaliser vos rêves d'études à l'étranger. Nous vous accompagnons de A à Z dans votre parcours académique international.",
    'footer.contact': 'Contact',
    'footer.address': 'Montée Jouvence, face station Camoco',
    'footer.services': 'Nos Services',
    'footer.service1': 'Orientation académique',
    'footer.service2': 'Recherche de bourses',
    'footer.service3': 'Assistance visa',
    'footer.service4': 'Préparation au départ',
    'footer.service5': 'Suivi post-arrivée',
    'footer.followus': 'Suivez-nous',
    'footer.event.title': '🎯 Événement à venir',
    'footer.event.name': 'Journée Clinique des Bourses',
    'footer.rights': 'Tous droits réservés.',
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': 'Conditions d\'utilisation',
  },
  en: {
    // Meta SEO
    'meta.title': "Go2skul | Scholarships in Cameroon 2025 - Free Consultation",
    'meta.description': "Join our Scholarship Clinic Day! Go2skul offers a free, personalized consultation to help you secure your admission and scholarship abroad (USA, Canada, etc.). Limited spots, register now!",

    // Header
    'nav.about': 'About',
    'nav.program': 'Program',
    'nav.registration': 'Registration',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Scholarship Clinic Day: Your Passport to Study Abroad',
    'hero.subtitle': '100% Free and Personalized Consultation',
    'hero.date': 'Saturday, October 11, 2025',
    'hero.location': 'Montée Jouvence, opposite Camoco station',
    'hero.cta': 'Register for Free',
    'hero.limited': 'Limited places! Don\'t miss this unique opportunity',
    'hero.time': '09:00 AM - 05:00 PM',

    // Program Section
    'program.title': 'A Program Designed for Your Success',
    'program.subtitle': 'Discover our personalized approach to maximize your admission chances',
    'program.scholarships.title': 'Available Scholarships',
    'program.advice.title': 'Personalized Advice',
    'program.advice.desc': 'According to your academic profile and goals',
    'program.documents.title': 'Application Assistance',
    'program.documents.desc': 'Optimized admission files',
    'program.financing.title': 'Financing Strategies',
    'program.financing.desc': 'Solutions for every budget',
    'program.benefits.title': 'What you will get:',
    'program.benefit1': 'Free evaluation of your profile',
    'program.benefit2': 'List of suitable scholarships',
    'program.benefit3': 'Personalized timeline',
    'program.benefit4': 'Post-consultation follow-up',

    // Why Choose Us
    'why.title': 'Why Choose Go2Skul?',
    'why.reviews': '4.9/5 - 500+ client reviews',
    'why.experience.title': 'Recognized Expertise',
    'why.experience.desc': 'Years of experience in international academic guidance',
    'why.experience.stats': '5+ years',
    'why.success.title': 'High Success Rate',
    'why.success.desc': '85% of our students secure their scholarships',
    'why.success.stats': '85%',
    'why.personalized.title': 'Personalized Support',
    'why.personalized.desc': 'Individual follow-up from A to Z until your departure',
    'why.personalized.stats': '1-on-1',
    'why.network.title': 'International Network',
    'why.network.desc': 'Partnerships with over 200 universities worldwide',
    'why.network.stats': '200+',
    'stats.students': 'Students guided',
    'stats.scholarships': 'XAF in scholarships obtained',
    'stats.countries': 'Partner countries',
    'stats.satisfaction': 'Satisfaction rate',
    'testimonials.title': 'What our students say',
    'testimonial.quote1': "Thanks to Go2skul, I got a full scholarship to study computer science in Canada. Their support was exceptional!",
    'testimonial.quote2': "The visa process seemed daunting, but the Go2skul team made it so simple. I'm in London now!",
    'testimonial.quote3': "I didn't know where to start. Go2skul gave me a clear roadmap and helped me every step of the way.",
    'testimonial.quote4': "An incredible service! They found a scholarship in Turkey that perfectly matched my profile.",
    'testimonial.quote5': "The personalized support makes all the difference. I felt supported throughout the entire process.",
    'testimonial.quote6': "I am now studying business in France, a dream come true thanks to Go2skul.",
    'testimonial.quote7': "Their expertise is unmatched. They know the ins and outs of international admissions.",
    'testimonial.quote8': "I highly recommend Go2skul to anyone wanting to study abroad. Professional and efficient.",
    'testimonial.quote9': "From university research to settling in China, they were there for me.",
    'testimonial.quote10': "My Go2skul advisor was more than a guide, a true mentor. Thank you for everything!",

    // Registration Form
    'form.title': 'Register Now, Places are Limited!',
    'form.subtitle': 'Fill out this form to reserve your spot for the free consultation',
    'form.contact.info': 'Contact Information',
    'form.limited.title': '⚡ Limited Spots!',
    'form.limited.desc': 'Don\'t miss this unique opportunity. Only 50 spots available for this free consultation.',
    'form.limited.status': 'Registration in progress...',
    'form.firstname': 'First Name',
    'form.lastname': 'Last Name',
    'form.email': 'Email',
    'form.phone': 'Phone',
    'form.phone.placeholder': '+1 555 123 4567',
    'form.city': 'City/Country',
    'form.city.placeholder': 'e.g., Lagos, Nigeria',
    'form.level': 'Current education level',
    'form.select': 'Select...',
    'form.level.option1': 'High School/GED',
    'form.level.option2': 'Associate Degree',
    'form.level.option3': 'Bachelor\'s Degree',
    'form.level.option4': 'Master\'s Degree',
    'form.level.option5': 'PhD',
    'form.level.option6': 'Other',
    'form.field': 'Desired field of study',
    'form.field.option1': 'Computer Science/IT',
    'form.field.option2': 'Engineering',
    'form.field.option3': 'Business/Management',
    'form.field.option4': 'Medicine/Health',
    'form.field.option5': 'Sciences',
    'form.field.option6': 'Arts/Design',
    'form.field.option7': 'Law',
    'form.field.option8': 'Education',
    'form.field.option9': 'Other',
    'form.countries': 'Destination countries (multiple choice)',
    'form.howheard': 'How did you hear about this event?',
    'form.howheard.option1': 'Social Media',
    'form.howheard.option2': 'Friends/Family',
    'form.howheard.option3': 'Website',
    'form.howheard.option4': 'Advertisement',
    'form.howheard.option5': 'Previous Event',
    'form.howheard.option6': 'Other',
    'form.submit': 'Confirm My Participation',
    'form.submitting': 'Registering...',
    'form.success.title': 'Registration Successful!',
    'form.success.message': 'Here is a summary of your registration. You can download it below. Click the button to join our exclusive WhatsApp group.',
    'form.download.pdf': 'Download as PDF',
    'form.download.word': 'Download as Word',
    'form.join.whatsapp': 'Join WhatsApp Group',
    'form.error': 'Registration error. Please try again.',
    'form.summary.title': 'Your Registration Summary',

    // Footer
    'footer.brand.desc': "Your trusted partner to achieve your dreams of studying abroad. We support you from A to Z in your international academic journey.",
    'footer.contact': 'Contact',
    'footer.address': 'Montée Jouvence, opposite Camoco station',
    'footer.services': 'Our Services',
    'footer.service1': 'Academic counseling',
    'footer.service2': 'Scholarship search',
    'footer.service3': 'Visa assistance',
    'footer.service4': 'Departure preparation',
    'footer.service5': 'Post-arrival support',
    'footer.followus': 'Follow us',
    'footer.event.title': '🎯 Upcoming Event',
    'footer.event.name': 'Scholarship Clinic Day',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'fr' | 'en'>('fr');

  const toggleLanguage = () => {
    const newLang = language === 'fr' ? 'en' : 'fr';
    setLanguage(newLang);
    document.documentElement.lang = newLang;
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
