import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMenu } from '../context/MenuContext';
import { useTranslation } from '../i18n/translations';

export default function AdminPage() {
  const { menuData, language, t } = useMenu();
  const { translate } = useTranslation(language);
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = menuData.categories || [];
  const items = filterCategory === 'all' ? menuData.menu : menuData.menu.filter(i => i.category === filterCategory);

  const getCatInfo = (catId) => categories.find(c => c.id === catId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-900 via-stone-800 to-stone-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-stone-900/90 backdrop-blur-xl border-b border-stone-700/50" id="admin-header">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-white">{translate('adminPanel')}</h1>
            <p className="text-xs text-stone-400">{translate('menuManagement')}</p>
          </div>
          <Link to="/menu" id="back-to-menu" className="text-sm text-amber-400 hover:text-amber-300 font-medium">
            {translate('backToMenu')}
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button onClick={() => setFilterCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap ${filterCategory === 'all' ? 'bg-amber-500 text-white' : 'bg-stone-700 text-stone-300 hover:bg-stone-600'}`}>
            All ({menuData.menu.length})
          </button>
          {categories.map(c => (
            <button key={c.id} onClick={() => setFilterCategory(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap ${filterCategory === c.id ? 'bg-amber-500 text-white' : 'bg-stone-700 text-stone-300 hover:bg-stone-600'}`}>
              {c.icon} {c.name.en} ({menuData.menu.filter(i => i.category === c.id).length})
            </button>
          ))}
        </div>

        {/* Items list */}
        <div className="space-y-3">
          {items.map((item) => {
            const cat = getCatInfo(item.category);
            return (
              <div key={item.id} className="bg-stone-800/80 rounded-xl p-4 border border-stone-700/50 flex items-center gap-4 animate-fade-in-up" id={`admin-item-${item.id}`}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">{cat?.icon}</span>
                    <h3 className="font-semibold text-white text-sm truncate">{t(item.name)}</h3>
                    {item.popular && <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded-full font-bold">🔥</span>}
                  </div>
                  <p className="text-xs text-stone-400 truncate">{t(item.description)}</p>
                </div>
                <span className="text-amber-400 font-bold text-sm whitespace-nowrap">{item.price} MAD</span>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
