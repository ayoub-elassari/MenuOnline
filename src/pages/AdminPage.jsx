import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMenu } from '../context/MenuContext';
import { useTranslation } from '../i18n/translations';

function ItemForm({ item, categories, onSave, onCancel, translate }) {
  const [form, setForm] = useState(item || {
    name: { en: '', fr: '', ar: '' },
    description: { en: '', fr: '', ar: '' },
    category: categories[0]?.id || '',
    price: '',
    popular: false,
  });

  const handleChange = (field, lang, value) => {
    if (lang) {
      setForm(prev => ({ ...prev, [field]: { ...prev[field], [lang]: value } }));
    } else {
      setForm(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.en || !form.category || !form.price) return;
    onSave({ ...form, price: Number(form.price) });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-5 shadow-lg border border-stone-200 space-y-4">
      <h3 className="font-bold text-stone-800 text-lg">{item ? translate('editItem') : translate('addItem')}</h3>

      {/* Name fields */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-stone-600">{translate('itemName')} *</label>
        {['en', 'fr', 'ar'].map(lang => (
          <div key={lang} className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-400 uppercase w-6">{lang}</span>
            <input type="text" value={form.name[lang] || ''} onChange={(e) => handleChange('name', lang, e.target.value)}
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
              className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-300"
              placeholder={`${translate('itemName')} (${lang.toUpperCase()})`}
              required={lang === 'en'} />
          </div>
        ))}
      </div>

      {/* Category + Price row */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium text-stone-600 block mb-1">{translate('category')} *</label>
          <select value={form.category} onChange={(e) => handleChange('category', null, e.target.value)}
            className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40">
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.icon} {c.name.en}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-stone-600 block mb-1">{translate('price')} (MAD) *</label>
          <input type="number" min="0" step="1" value={form.price} onChange={(e) => handleChange('price', null, e.target.value)}
            className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            required />
        </div>
      </div>

      {/* Description fields */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-stone-600">{translate('description')} <span className="text-stone-400">({translate('optional')})</span></label>
        {['en', 'fr', 'ar'].map(lang => (
          <div key={lang} className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-400 uppercase w-6">{lang}</span>
            <input type="text" value={form.description?.[lang] || ''} onChange={(e) => handleChange('description', lang, e.target.value)}
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
              className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder={`${translate('description')} (${lang.toUpperCase()})`} />
          </div>
        ))}
      </div>

      {/* Popular toggle */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" checked={form.popular || false} onChange={(e) => handleChange('popular', null, e.target.checked)}
          className="w-4 h-4 rounded accent-amber-500" />
        <span className="text-sm text-stone-600">🔥 {translate('markPopular')}</span>
      </label>

      {/* Actions */}
      <div className="flex gap-2 pt-2">
        <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/25 cursor-pointer">
          {translate('save')}
        </button>
        <button type="button" onClick={onCancel} className="px-5 py-2.5 bg-stone-100 text-stone-600 rounded-xl font-medium text-sm hover:bg-stone-200 cursor-pointer">
          {translate('cancel')}
        </button>
      </div>
    </form>
  );
}

export default function AdminPage() {
  const { menuData, language, t, addMenuItem, updateMenuItem, deleteMenuItem, resetData } = useMenu();
  const { translate } = useTranslation(language);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = menuData.categories || [];
  const items = filterCategory === 'all' ? menuData.menu : menuData.menu.filter(i => i.category === filterCategory);

  const handleSave = (itemData) => {
    if (editingItem) {
      updateMenuItem(editingItem.id, itemData);
    } else {
      addMenuItem(itemData);
    }
    setShowForm(false);
    setEditingItem(null);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(translate('confirmDelete'))) {
      deleteMenuItem(id);
    }
  };

  const handleReset = () => {
    if (window.confirm(translate('resetConfirm'))) {
      resetData();
    }
  };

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
        {/* Actions bar */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => { setShowForm(true); setEditingItem(null); }} id="add-item-btn"
            className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/25 cursor-pointer">
            + {translate('addItem')}
          </button>
          <button onClick={handleReset} id="reset-data-btn"
            className="px-4 py-2.5 bg-stone-700 text-stone-300 rounded-xl font-medium text-sm hover:bg-stone-600 cursor-pointer">
            {translate('resetData')}
          </button>
        </div>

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

        {/* Form */}
        {showForm && (
          <div className="animate-fade-in-up">
            <ItemForm
              item={editingItem}
              categories={categories}
              onSave={handleSave}
              onCancel={() => { setShowForm(false); setEditingItem(null); }}
              translate={translate}
            />
          </div>
        )}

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
                <div className="flex gap-1.5">
                  <button onClick={() => handleEdit(item)} className="p-2 bg-stone-700 hover:bg-stone-600 rounded-lg text-stone-300 cursor-pointer" title="Edit">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 bg-stone-700 hover:bg-red-600/80 rounded-lg text-stone-300 hover:text-white cursor-pointer" title="Delete">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
