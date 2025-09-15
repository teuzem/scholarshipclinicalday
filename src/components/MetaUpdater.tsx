import React, { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const MetaUpdater: React.FC = () => {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t('meta.title');
    
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', t('meta.description'));
    }
    
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', t('meta.title'));
    }

    const ogDescriptionTag = document.querySelector('meta[property="og:description"]');
    if (ogDescriptionTag) {
      ogDescriptionTag.setAttribute('content', t('meta.description'));
    }

    const twitterTitleTag = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitleTag) {
      twitterTitleTag.setAttribute('content', t('meta.title'));
    }

    const twitterDescriptionTag = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescriptionTag) {
      twitterDescriptionTag.setAttribute('content', t('meta.description'));
    }

  }, [t]);

  return null; // This component does not render anything
};

export default MetaUpdater;
