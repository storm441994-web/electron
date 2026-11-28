import React from 'react';
import {
  Play,
  Square,
  Sparkles,
  BookOpen,
  Video,
  Code2,
  Trophy,
  Volume2,
  VolumeX,
  RotateCw,
  Trash2,
  Download,
  Share2,
  Layers,
  Palette,
  Undo2,
  Languages,
  CheckCircle2
} from 'lucide-react';

export const WIRE_COLORS = [
  { id: 'red', color: '#ef4444', nameAr: 'أحمر (+VCC)', nameEn: 'Red (+VCC)' },
  { id: 'black', color: '#1e293b', nameAr: 'أسود (GND)', nameEn: 'Black (GND)' },
  { id: 'green', color: '#22c55e', nameAr: 'أخضر (إشارة)', nameEn: 'Green (Signal)' },
  { id: 'blue', color: '#3b82f6', nameAr: 'أزرق', nameEn: 'Blue' },
  { id: 'yellow', color: '#eab308', nameAr: 'أصفر', nameEn: 'Yellow' },
  { id: 'orange', color: '#f97316', nameAr: 'برتقالي', nameEn: 'Orange' },
  { id: 'purple', color: '#a855f7', nameAr: 'بنفسجي', nameEn: 'Purple' },
  { id: 'white', color: '#f8fafc', nameAr: 'أبيض', nameEn: 'White' }
];

export default function Navbar({
  isSimulating,
  onToggleSimulation,
  activeCircuit,
  onOpenCatalog,
  onOpenVideoGuide,
  onOpenCodeModal,
  onOpenAchievements,
  activeWireColor,
  onChangeWireColor,
  isMuted,
  onToggleMute,
  onClearCanvas,
  onRotateSelected,
  onDeleteSelected,
  onExportImage,
  lang,
  onToggleLang,
  completedCount = 0
}) {
  const isAr = lang === 'ar';

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white shadow-xl sticky top-0 z-40 select-none">
      {/* Top Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3 flex-wrap">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/30 ring-2 ring-orange-400/40 animate-pulse">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-rose-400 bg-clip-text text-transparent">
                {isAr ? 'عالم الدوائر الإلكترونية' : 'TinkerCircuits Kids'}
              </h1>
              <span className="bg-amber-500/20 text-amber-300 text-xs px-2 py-0.5 rounded-full font-bold border border-amber-500/30">
                STEM
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              {isAr ? 'محاكي تفاعلي ومختبر إلكترونيات للأطفال والمخترعين' : 'Interactive Circuit Prototyping Sandbox for Kids'}
            </p>
          </div>
        </div>

        {/* Big Start / Stop Simulation Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSimulation}
            className={`px-5 py-2.5 rounded-2xl font-black text-sm sm:text-base flex items-center gap-2.5 shadow-xl transition-all transform active:scale-95 ${
              isSimulating
                ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/40 ring-4 ring-rose-500/30 animate-pulse'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/40 ring-4 ring-emerald-400/30'
            }`}
          >
            {isSimulating ? (
              <>
                <Square className="w-5 h-5 fill-current" />
                <span>{isAr ? 'إيقاف المحاكاة' : 'Stop Simulation'}</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>{isAr ? 'بدء تشغيل المحاكاة' : 'Start Simulation'}</span>
              </>
            )}
          </button>
        </div>

        {/* Feature Navigation Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* 50 Circuits Catalog */}
          <button
            onClick={onOpenCatalog}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-amber-200 border border-amber-500/30 flex items-center gap-2 text-xs sm:text-sm font-bold shadow-md transition"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>{isAr ? 'مكتبة الـ 50 دائرة' : '50 Circuits'}</span>
            <span className="bg-amber-500 text-slate-950 text-xs px-1.5 py-0.2 rounded-full font-black">
              50
            </span>
          </button>

          {/* Animated Video Guide */}
          <button
            onClick={onOpenVideoGuide}
            className="px-3.5 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-indigo-200 hover:text-white border border-indigo-500/40 flex items-center gap-2 text-xs sm:text-sm font-bold shadow-md transition"
          >
            <Video className="w-4 h-4 text-indigo-400" />
            <span>{isAr ? 'فيديو طريقة التوصيل' : 'Video Guide'}</span>
          </button>

          {/* Code & Blocks */}
          <button
            onClick={onOpenCodeModal}
            className="px-3.5 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 text-purple-200 hover:text-white border border-purple-500/40 flex items-center gap-2 text-xs sm:text-sm font-bold shadow-md transition"
          >
            <Code2 className="w-4 h-4 text-purple-400" />
            <span>{isAr ? 'الكود والبلوكات' : 'Code / Blocks'}</span>
          </button>

          {/* Achievements / Certificate */}
          <button
            onClick={onOpenAchievements}
            className="px-3.5 py-2 rounded-xl bg-amber-950 hover:bg-amber-900 text-amber-200 hover:text-white border border-amber-500/40 flex items-center gap-2 text-xs sm:text-sm font-bold shadow-md transition"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="hidden md:inline">{isAr ? 'الإنجازات والشهادة' : 'Achievements'}</span>
            <span className="bg-amber-500/30 text-amber-300 text-xs px-1.5 py-0.5 rounded-full font-bold">
              {completedCount}/50
            </span>
          </button>
        </div>

        {/* Utilities: Sound, Rotate, Delete, Clear, Export, Lang */}
        <div className="flex items-center gap-1.5">
          {/* Sound Toggle */}
          <button
            onClick={onToggleMute}
            title={isMuted ? (isAr ? 'تشغيل الصوت' : 'Unmute') : (isAr ? 'كتم الصوت' : 'Mute')}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* Language Toggle */}
          <button
            onClick={onToggleLang}
            title={isAr ? 'Switch to English' : 'التحويل للعربية'}
            className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition flex items-center gap-1"
          >
            <Languages className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          {/* Export PNG */}
          <button
            onClick={onExportImage}
            title={isAr ? 'تصدير الدائرة كصورة' : 'Export Circuit as Image'}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
          >
            <Download className="w-4 h-4 text-blue-400" />
          </button>
        </div>
      </div>

      {/* Secondary Quick Action Bar: Wire Color Palette & Editing Tools */}
      <div className="bg-slate-950/80 border-t border-slate-800/80 px-4 py-1.5 flex items-center justify-between gap-3 text-xs overflow-x-auto">
        {/* Active Circuit Info Banner */}
        <div className="flex items-center gap-2 min-w-max">
          <span className="text-slate-400 font-medium">
            {isAr ? 'الدائرة الحالية:' : 'Active Project:'}
          </span>
          <span className="bg-slate-800 text-cyan-300 font-bold px-2.5 py-0.5 rounded-lg border border-cyan-500/30 flex items-center gap-1.5">
            <span className="text-amber-400 font-black">#{activeCircuit?.id || 1}</span>
            <span>{isAr ? activeCircuit?.titleAr : activeCircuit?.titleEn}</span>
          </span>
        </div>

        {/* Wire Color Picker */}
        <div className="flex items-center gap-2 min-w-max">
          <span className="text-slate-400 font-medium flex items-center gap-1">
            <Palette className="w-3.5 h-3.5 text-slate-400" />
            {isAr ? 'لون السلك:' : 'Wire Color:'}
          </span>
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {WIRE_COLORS.map(wc => (
              <button
                key={wc.id}
                onClick={() => onChangeWireColor(wc.color)}
                title={isAr ? wc.nameAr : wc.nameEn}
                style={{ backgroundColor: wc.color }}
                className={`w-5 h-5 rounded-full transition transform hover:scale-125 border ${
                  activeWireColor === wc.color
                    ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110'
                    : 'border-slate-700 opacity-80 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Editing Tools: Rotate, Delete, Clear */}
        <div className="flex items-center gap-1.5 min-w-max">
          <button
            onClick={onRotateSelected}
            title={isAr ? 'تدوير العنصر المحدد (R)' : 'Rotate Component (R)'}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center gap-1.5 transition font-semibold"
          >
            <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isAr ? 'تدوير (R)' : 'Rotate'}</span>
          </button>

          <button
            onClick={onDeleteSelected}
            title={isAr ? 'حذف العنصر أو السلك المحدد (Del)' : 'Delete Selected (Del)'}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-300 hover:text-rose-200 flex items-center gap-1.5 transition font-semibold"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
            <span>{isAr ? 'حذف' : 'Delete'}</span>
          </button>

          <button
            onClick={onClearCanvas}
            title={isAr ? 'مسح كافة العناصر والبدء من جديد' : 'Clear All'}
            className="px-2.5 py-1 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/40 text-rose-300 text-xs font-semibold transition"
          >
            {isAr ? 'مسح اللوحة' : 'Clear All'}
          </button>
        </div>
      </div>
    </header>
  );
}
