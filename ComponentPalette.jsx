import React, { useState } from 'react';
import {
  COMPONENT_CATEGORIES,
  COMPONENTS_DATA
} from '../data/componentsCatalog';
import {
  Sparkles,
  BatteryCharging,
  Lightbulb,
  Sliders,
  Radio,
  Cpu,
  Gamepad2,
  Grid,
  Search,
  Plus,
  Info
} from 'lucide-react';

const ICONS_MAP = {
  Sparkles,
  BatteryCharging,
  Lightbulb,
  Sliders,
  Radio,
  Cpu,
  Gamepad2,
  Grid
};

export default function ComponentPalette({ onAddComponent, lang = 'ar' }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const isAr = lang === 'ar';

  const componentsList = Object.values(COMPONENTS_DATA).filter(comp => {
    const matchesCat = activeCategory === 'all' || comp.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      comp.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.descAr.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <aside className="w-72 lg:w-80 bg-slate-900/95 border-r border-slate-800 text-slate-200 flex flex-col h-[calc(100vh-105px)] select-none shadow-2xl z-20">
      {/* Category Pills Header */}
      <div className="p-3 border-b border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-sm text-slate-100 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{isAr ? 'عناصر الدوائر الإلكترونية' : 'Components Library'}</span>
          </h2>
          <span className="text-xs bg-slate-800 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-slate-700">
            {componentsList.length}
          </span>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'ابحث عن عنصر (بطارية، LED، حساس...)' : 'Search component...'}
            className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-400/60 transition"
          />
        </div>

        {/* Categories Scroll */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-700">
          {COMPONENT_CATEGORIES.map(cat => {
            const Icon = ICONS_MAP[cat.icon] || Sparkles;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{isAr ? cat.nameAr : cat.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Components Grid List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {componentsList.length === 0 ? (
          <div className="text-center py-10 text-slate-500 text-xs">
            {isAr ? 'لم يتم العثور على عناصر مطابقة' : 'No components found'}
          </div>
        ) : (
          componentsList.map(comp => (
            <div
              key={comp.id}
              className="group bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800/90 hover:border-amber-500/40 rounded-2xl p-2.5 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div className="flex items-start gap-2.5">
                {/* Visual Thumbnail Preview */}
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-lg shrink-0 group-hover:scale-105 transition">
                  {comp.category === 'power' && '🔋'}
                  {comp.category === 'outputs' && (comp.color ? '💡' : '⚡')}
                  {comp.category === 'inputs' && '🎛️'}
                  {comp.category === 'sensors' && '📡'}
                  {comp.category === 'semiconductors' && '🔲'}
                  {comp.category === 'controllers' && '🤖'}
                  {comp.category === 'boards' && '🧱'}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-slate-100 group-hover:text-amber-300 truncate">
                    {isAr ? comp.nameAr : comp.nameEn}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
                    {isAr ? comp.descAr : comp.nameEn}
                  </p>
                </div>
              </div>

              {/* Add Button */}
              <button
                onClick={() => onAddComponent(comp.id)}
                className="mt-2.5 w-full py-1.5 px-3 bg-slate-900 hover:bg-amber-500 text-slate-300 hover:text-slate-950 border border-slate-800 hover:border-amber-400 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-95 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAr ? 'إضافة إلى مساحة العمل' : 'Add to Canvas'}</span>
              </button>
            </div>
          ))
        )}
      </div>

      {/* Helpful Hint Footer */}
      <div className="p-2.5 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
        <Info className="w-4 h-4 text-cyan-400 shrink-0" />
        <span>{isAr ? 'اضغط على أطراف العناصر لتوصيل الأسلاك الملونة' : 'Click component pins to draw colored wires'}</span>
      </div>
    </aside>
  );
}
