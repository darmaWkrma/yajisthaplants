import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

type Language = 'en' | 'id';

interface I18nContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (translations: { en: string; id: string } | undefined) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('id'); // Default to Indonesian

  const t = useCallback((translations: { en: string; id: string } | undefined) => {
    if (!translations) return '';
    return translations[language];
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};