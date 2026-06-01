import { useTranslation } from '../i18n/translations';
import { useMenu } from '../context/MenuContext';

export default function SearchBar({ value, onChange }) {
  const { language } = useMenu();
  const { translate } = useTranslation(language);

  return (
    <div className="px-4" id="search-bar">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          id="search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={translate('searchPlaceholder')}
          className="w-full pl-11 pr-4 py-3 bg-white/80 backdrop-blur-sm border border-stone-200/60
            rounded-2xl text-sm text-stone-700 placeholder-stone-400
            focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-300
            focus:bg-white shadow-sm transition-all duration-200"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer"
            aria-label="Clear search"
          >
            <svg className="w-4 h-4 text-stone-400 hover:text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
