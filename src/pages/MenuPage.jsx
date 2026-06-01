import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useMenu } from '../context/MenuContext';
import { useTranslation } from '../i18n/translations';
import LanguageSwitcher from '../components/LanguageSwitcher';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import MenuItem from '../components/MenuItem';

export default function MenuPage() {
  const { menuData, language, t, isRTL } = useMenu();
  const { translate } = useTranslation(language);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    let items = menuData.menu;
    if (activeCategory !== 'all') {
      items = items.filter(item => item.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      items = items.filter(item => {
        const name = t(item.name).toLowerCase();
        const desc = t(item.description).toLowerCase();
        return name.includes(query) || desc.includes(query);
      });
    }
    return items;
  }, [menuData.menu, activeCategory, searchQuery, language]);

  const groupedItems = useMemo(() => {
    if (activeCategory !== 'all') {
      return [{ categoryId: activeCategory, items: filteredItems }];
    }
    const groups = [];
    for (const cat of (menuData.categories || [])) {
      const catItems = filteredItems.filter(item => item.category === cat.id);
      if (catItems.length > 0) groups.push({ categoryId: cat.id, items: catItems });
    }
    return groups;
  }, [filteredItems, activeCategory, menuData.categories]);

  const getCategoryInfo = (catId) => menuData.categories?.find(c => c.id === catId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-orange-50/30 to-stone-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-50 glass-dark" id="menu-header">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                {t(menuData.restaurantName)}
              </h1>
              <p className="text-amber-300/80 text-xs font-medium tracking-wide">{t(menuData.restaurantTagline)}</p>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
        <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      </header>

      <div className="max-w-lg mx-auto px-4 pt-4 pb-2">
        <p className="text-center text-stone-400 text-xs tracking-widest uppercase font-medium">{translate('scanToOrder')}</p>
      </div>

      <div className="max-w-lg mx-auto py-3">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      <div className="max-w-lg mx-auto pb-4">
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={(cat) => { setActiveCategory(cat); setSearchQuery(''); }} />
      </div>

      <main className="max-w-lg mx-auto px-4 pb-24" id="menu-items">
        {groupedItems.length === 0 ? (
          <div className="text-center py-16 animate-fade-in-up">
            <div className="text-5xl mb-4">🍽️</div>
            <p className="text-stone-500 font-medium">{translate('noResults')}</p>
            <p className="text-stone-400 text-sm mt-1">{translate('tryDifferent')}</p>
          </div>
        ) : (
          groupedItems.map((group) => {
            const catInfo = getCategoryInfo(group.categoryId);
            return (
              <section key={group.categoryId} className="mb-8" id={`section-${group.categoryId}`}>
                <div className="flex items-center gap-3 mb-4 px-1">
                  <span className="text-2xl">{catInfo?.icon}</span>
                  <div>
                    <h2 className="text-lg font-bold text-stone-800" style={{ fontFamily: "'Playfair Display', serif" }}>{t(catInfo?.name)}</h2>
                    <p className="text-xs text-stone-400">{group.items.length} {translate('items')}</p>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-stone-200 to-transparent" />
                </div>
                <div className="space-y-3">
                  {group.items.map((item, idx) => (
                    <MenuItem key={item.id} item={item} index={idx} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-40" id="menu-footer">
        <div className="bg-gradient-to-t from-stone-50 via-stone-50/95 to-transparent pt-6 pb-4">
          <div className="max-w-lg mx-auto px-4 flex items-center justify-between">
            <p className="text-xs text-stone-400">{translate('poweredBy')}</p>
            <Link to="/admin" id="admin-link" className="text-xs text-amber-600 hover:text-amber-700 font-medium flex items-center gap-1">
              ⚙️ {translate('manageMenu')}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
