import { useMenu } from '../context/MenuContext';

const languages = [
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'ar', label: 'AR', flag: '🇲🇦' },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useMenu();

  return (
    <div className="flex items-center gap-1" id="language-switcher">
      {languages.map((lang) => (
        <button
          key={lang.code}
          id={`lang-btn-${lang.code}`}
          onClick={() => setLanguage(lang.code)}
          className={`
            px-2.5 py-1.5 rounded-full text-xs font-semibold
            transition-all duration-200 cursor-pointer
            ${language === lang.code
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30 scale-105'
              : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }
          `}
          aria-label={`Switch to ${lang.label}`}
        >
          <span className="mr-1">{lang.flag}</span>
          {lang.label}
        </button>
      ))}
    </div>
  );
}
