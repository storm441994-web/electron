import React, { useState } from 'react';
import {
  CIRCUIT_LEVELS,
  CIRCUITS_DATA
} from '../data/circuitsLibrary';
import {
  X,
  Search,
  BookOpen,
  Video,
  Play,
  Sparkles,
  CheckCircle2,
  Lock,
  Layers,
  Flame,
  Award
} from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function CircuitsCatalogModal({
  isOpen,
  onClose,
  onSelectCircuit,
  onOpenVideoForCircuit,
  activeCircuitId,
  completedIds = [],
  lang = 'ar'
}) {
  const isAr = lang === 'ar';
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredCircuits = CIRCUITS_DATA.filter(circuit => {
    const matchesLevel = selectedLevel === 'all' || circuit.level === Number(selectedLevel);
    const matchesSearch =
      !searchQuery ||
      circuit.titleAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      circuit.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      circuit.conceptAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      circuit.storyAr.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-xl font-extrabold text-white">
                  {isAr ? 'مكتبة الـ 50 دائرة إلكترونية التعليمية' : '50 Circuit Projects Curriculum'}
                </h2>
                <span className="bg-amber-500 text-slate-950 font-black text-xs px-2 py-0.5 rounded-full">
                  50 / 50
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {isAr
                  ? 'مقسمة على 5 مستويات شيقة تنمي مهارات التفكير والاختراع لدى الأطفال'
                  : '5 progressive levels from basic electricity to advanced robotics & IoT'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Level Filters & Search */}
        <div className="bg-slate-950/80 px-6 py-3 border-b border-slate-800 space-y-3">
          {/* Level Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-700">
            <button
              onClick={() => setSelectedLevel('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedLevel === 'all'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {isAr ? 'جميع الدوائر (50)' : 'All Projects (50)'}
            </button>
            {CIRCUIT_LEVELS.map(lvl => {
              const isSelected = selectedLevel === String(lvl.id);
              return (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLevel(String(lvl.id))}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <span>{lvl.badge}</span>
                  <span>{isAr ? lvl.nameAr : lvl.nameEn}</span>
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث عن دائرة بالاسم أو المفهوم (مثال: إشارة المرور، الليزر، الروبوت...)' : 'Search circuits by title or concept...'}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-400/60 transition"
            />
          </div>
        </div>

        {/* Circuits Grid */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-900/60">
          {filteredCircuits.map(circuit => {
            const isCompleted = completedIds.includes(circuit.id);
            const isActive = activeCircuitId === circuit.id;

            return (
              <div
                key={circuit.id}
                className={`group bg-slate-950 border rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 hover:scale-[1.02] shadow-lg ${
                  isActive
                    ? 'border-amber-400 ring-2 ring-amber-400/30'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Top Badge & Number */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 font-black text-xs flex items-center justify-center border border-amber-500/30">
                        #{circuit.id}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        {circuit.difficulty}
                      </span>
                    </div>

                    {isCompleted ? (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isAr ? 'مكتمل' : 'Completed'}</span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500">
                        {circuit.duration}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-extrabold text-sm text-slate-100 group-hover:text-amber-300 transition mb-1 leading-snug">
                    {isAr ? circuit.titleAr : circuit.titleEn}
                  </h3>

                  {/* Tagline / Story */}
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">
                    {isAr ? circuit.storyAr : circuit.conceptAr}
                  </p>
                </div>

                {/* Actions: Video Guide & Load Circuit */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2">
                  <button
                    onClick={() => {
                      onOpenVideoForCircuit(circuit);
                      sound.playSnap();
                    }}
                    className="flex-1 py-1.5 px-2 bg-indigo-950/60 hover:bg-indigo-900 border border-indigo-500/40 text-indigo-200 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    <Video className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{isAr ? 'فيديو الشرح' : 'Video Guide'}</span>
                  </button>

                  <button
                    onClick={() => {
                      onSelectCircuit(circuit);
                      onClose();
                      sound.playCelebration();
                    }}
                    className="flex-1 py-1.5 px-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isAr ? 'فتح وتجربة' : 'Build Now'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>
            {isAr
              ? `تم عرض ${filteredCircuits.length} دائرة من أصل 50`
              : `Showing ${filteredCircuits.length} of 50 projects`}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
