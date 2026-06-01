import { useMenu } from '../context/MenuContext';
import { useTranslation } from '../i18n/translations';

export default function CategoryFilter({ activeCategory, onCategoryChange }) {
  const { menuData, language, t } = useMenu();
  const { translate } = useTranslation(language);

  const categories = menuData.categories || [];

  const getCategoryCount = (catId) => {
    if (catId === 'all') return menuData.menu.length;
    return menuData.menu.filter(item => item.category === catId).length;
  };

  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-hide" id="category-filter">
      <div className="flex gap-2 px-4 min-w-max">
        {/* All categories button */}
        <button
          id="category-all"
          onClick={() => onCategoryChange('all')}
          className={`
            flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium
            whitespace-nowrap transition-all duration-200 cursor-pointer
            ${activeCategory === 'all'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25'
              : 'bg-white/80 text-stone-600 hover:bg-white hover:shadow-md border border-stone-200/60'
            }
          `}
        >
          <span>✨</span>
          <span>{translate('allCategories')}</span>
          <span className={`text-xs px-1.5 py-0.5 rounded-full ${
            activeCategory === 'all' ? 'bg-white/25' : 'bg-stone-100'
          }`}>
            {getCategoryCount('all')}
          </span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`category-${cat.id}`}
            onClick={() => onCategoryChange(cat.id)}
            className={`
              flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium
              whitespace-nowrap transition-all duration-200 cursor-pointer
              ${activeCategory === cat.id
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25'
                : 'bg-white/80 text-stone-600 hover:bg-white hover:shadow-md border border-stone-200/60'
              }
            `}
          >
            <span>{cat.icon}</span>
            <span>{t(cat.name)}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              activeCategory === cat.id ? 'bg-white/25' : 'bg-stone-100'
            }`}>
              {getCategoryCount(cat.id)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
