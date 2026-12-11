import React, { createContext, useContext, useState, useEffect } from 'react';
import { VisualDirection, UserProfile, ActiveTab } from '../types';

interface ThemeContextType {
  direction: VisualDirection;
  setDirection: (dir: VisualDirection) => void;
  activeProfile: UserProfile;
  setActiveProfile: (profile: UserProfile) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  fontSize: 'normal' | 'large' | 'xlarge';
  setFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
  highContrast: boolean;
  setHighContrast: (contrast: boolean) => void;
  termQuery: string;
  setTermQuery: (q: string) => void;
  selectedGlossaryTerm: string | null;
  setSelectedGlossaryTerm: (term: string | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [direction, setDirection] = useState<VisualDirection>('institucional');
  const [activeProfile, setActiveProfile] = useState<UserProfile>('ciudadania');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [termQuery, setTermQuery] = useState('');
  const [selectedGlossaryTerm, setSelectedGlossaryTerm] = useState<string | null>(null);

  // Scroll to top when activeTab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Apply global accessibility classes on <html> without inline styles (strict CSP safe)
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-font-large', fontSize === 'large');
    root.classList.toggle('a11y-font-xlarge', fontSize === 'xlarge');
    root.classList.toggle('a11y-high-contrast', highContrast);
    return () => {
      root.classList.remove('a11y-font-large', 'a11y-font-xlarge', 'a11y-high-contrast');
    };
  }, [fontSize, highContrast]);

  return (
    <ThemeContext.Provider
      value={{
        direction,
        setDirection,
        activeProfile,
        setActiveProfile,
        activeTab,
        setActiveTab,
        fontSize,
        setFontSize,
        highContrast,
        setHighContrast,
        termQuery,
        setTermQuery,
        selectedGlossaryTerm,
        setSelectedGlossaryTerm,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
