import { Language } from '@/data/characters';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export const LanguageSelector = ({ currentLanguage, onLanguageChange }: LanguageSelectorProps) => {
  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'EN', flag: '🇬🇧' },
    { code: 'hi', label: 'हि', flag: '🇮🇳' },
    { code: 'bn', label: 'বা', flag: '🇧🇩' },
  ];

  return (
    <div className="flex items-center gap-1 glass-card p-1 rounded-full">
      {languages.map(lang => (
        <button
          key={lang.code}
          onClick={() => onLanguageChange(lang.code)}
          className={`
            px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300
            ${currentLanguage === lang.code 
              ? 'bg-primary text-primary-foreground box-glow-cyan' 
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }
          `}
        >
          <span className="mr-1">{lang.flag}</span>
          {lang.label}
        </button>
      ))}
    </div>
  );
};
