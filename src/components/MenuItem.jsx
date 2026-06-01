import { useMenu } from '../context/MenuContext';
import { useTranslation } from '../i18n/translations';

export default function MenuItem({ item, index }) {
  const { language, t } = useMenu();
  const { translate } = useTranslation(language);

  return (
    <div
      className="animate-fade-in-up group"
      style={{ animationDelay: `${index * 60}ms` }}
      id={`menu-item-${item.id}`}
    >
      <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl
        border border-stone-100 transition-all duration-300
        hover:-translate-y-1 hover:border-amber-200/50 relative overflow-hidden">

        {/* Content */}
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <h3 className="font-semibold text-stone-800 text-base leading-tight
                group-hover:text-amber-700 transition-colors">
                {t(item.name)}
              </h3>
              {item.popular && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full
                  bg-gradient-to-r from-amber-400 to-orange-400 text-white text-[10px]
                  font-bold uppercase tracking-wider shadow-sm">
                  🔥 {translate('popular')}
                </span>
              )}
            </div>

            {item.description && t(item.description) && (
              <p className="text-stone-400 text-sm leading-relaxed line-clamp-2">
                {t(item.description)}
              </p>
            )}
          </div>

          {/* Price */}
          <div className="flex-shrink-0 text-right">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl
              px-3 py-2 border border-amber-100/80">
              <span className="text-lg font-bold text-amber-700">
                {item.price}
              </span>
              <span className="text-[10px] text-amber-500 font-medium block -mt-0.5">
                {translate('currency')}
              </span>
            </div>
          </div>
        </div>

        {/* Subtle accent bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r
          from-transparent via-amber-300 to-transparent opacity-0
          group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </div>
  );
}
