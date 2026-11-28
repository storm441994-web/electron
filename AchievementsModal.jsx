import React, { useState } from 'react';
import {
  X,
  Trophy,
  Award,
  Star,
  CheckCircle2,
  Printer,
  Sparkles,
  User,
  Zap,
  Cpu,
  Rocket
} from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';
import confetti from 'canvas-confetti';

const BADGES = [
  { id: 'spark_starter', nameAr: 'مستكشف الشرارة الأولى', nameEn: 'Spark Explorer', icon: '⚡', req: 1, descAr: 'إكمال أول دائرة كهربائية بنجاح!' },
  { id: 'light_master', nameAr: 'ساحر الأضواء', nameEn: 'Light Magician', icon: '💡', req: 5, descAr: 'إتقان دوائر التوالي والتوازي ومصابيح LED.' },
  { id: 'breadboard_pro', nameAr: 'مهندس لوحة التجارب', nameEn: 'Breadboard Engineer', icon: '🧱', req: 15, descAr: 'بناء 15 دائرة متقنة على لوحة التجارب.' },
  { id: 'analog_wizard', nameAr: 'ساحر الترانزستور والمؤقت 555', nameEn: '555 Analog Wizard', icon: '🎛️', req: 25, descAr: 'بناء دوائر الصوت ومفاتيح اللمس والوميض.' },
  { id: 'arduino_coder', nameAr: 'مبرمج الأردوينو الذكي', nameEn: 'Arduino Genius', icon: '🤖', req: 35, descAr: 'برمجة الحساسات وشاشات LCD ورادار المسافات.' },
  { id: 'master_inventor', nameAr: 'المخترع العبقري المعتمد', nameEn: 'Master STEM Roboticist', icon: '🚀', req: 50, descAr: 'إتمام جميع الـ 50 دائرة إلكترونية بالكامل!' }
];

export default function AchievementsModal({
  isOpen,
  onClose,
  completedCount = 0,
  lang = 'ar'
}) {
  const isAr = lang === 'ar';
  const [studentName, setStudentName] = useState('المخترع الصغير البطل');
  const [isEditingName, setIsEditingName] = useState(false);

  if (!isOpen) return null;

  const triggerCertificateCelebration = () => {
    sound.playCelebration();
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-white">
                  {isAr ? 'لوحة إنجازات المخترع الصغير' : 'Junior Inventor Achievements'}
                </h2>
                <span className="bg-amber-500 text-slate-950 font-black text-xs px-2 py-0.5 rounded-full">
                  {completedCount} / 50
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {isAr ? 'شارات التميز وشهادة التخرج الإلكترونية' : 'Badges of honor & printable STEM certificate'}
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

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-950">
          
          {/* Progress Overview Bar */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span className="flex items-center gap-2 text-amber-400 font-extrabold">
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'التقدم الإجمالي نحو رتبة المخترع الكبير:' : 'Overall Journey Progress:'}</span>
              </span>
              <span>{Math.round((completedCount / 50) * 100)}%</span>
            </div>

            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div
                style={{ width: `${Math.min(100, Math.max(5, (completedCount / 50) * 100))}%` }}
                className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-emerald-400 rounded-full transition-all duration-500 shadow"
              />
            </div>
          </div>

          {/* Badges Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>{isAr ? 'شارات التميز والأوسمة' : 'Badges of Mastery'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {BADGES.map(badge => {
                const isUnlocked = completedCount >= badge.req;
                return (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-2xl border transition flex items-start gap-3.5 ${
                      isUnlocked
                        ? 'bg-amber-950/20 border-amber-500/40 shadow-lg shadow-amber-500/5'
                        : 'bg-slate-900/40 border-slate-800/80 opacity-50'
                    }`}
                  >
                    <div className="text-3xl p-2 bg-slate-900 rounded-2xl border border-slate-800 shrink-0">
                      {badge.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-white truncate">
                          {isAr ? badge.nameAr : badge.nameEn}
                        </h4>
                        {isUnlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                        {isAr ? badge.descAr : badge.nameEn}
                      </p>
                      <span className="text-[10px] text-amber-400 font-bold block mt-1.5">
                        {isAr ? `يتطلب ${badge.req} دوائر` : `Requires ${badge.req} projects`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Official Junior Inventor Certificate (Printable) */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>{isAr ? 'شهادة المخترع الصغير المعتمدة' : 'Official STEM Certificate'}</span>
              </h3>

              <div className="flex gap-2">
                <button
                  onClick={triggerCertificateCelebration}
                  className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black rounded-xl transition flex items-center gap-1.5 shadow"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAr ? 'احتفال 🎉' : 'Celebrate'}</span>
                </button>
                <button
                  onClick={handlePrint}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 border border-slate-700"
                >
                  <Printer className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isAr ? 'طباعة الشهادة' : 'Print Certificate'}</span>
                </button>
              </div>
            </div>

            {/* Certificate Canvas Box */}
            <div
              id="printable-certificate"
              className="bg-gradient-to-b from-amber-50 via-white to-amber-50 text-slate-900 border-8 border-double border-amber-600 rounded-3xl p-8 shadow-2xl relative text-center space-y-4 select-text"
            >
              {/* Corner Ornaments */}
              <div className="absolute top-3 left-3 text-amber-600 font-serif text-xl">✦</div>
              <div className="absolute top-3 right-3 text-amber-600 font-serif text-xl">✦</div>
              <div className="absolute bottom-3 left-3 text-amber-600 font-serif text-xl">✦</div>
              <div className="absolute bottom-3 right-3 text-amber-600 font-serif text-xl">✦</div>

              <div className="text-amber-700 text-xs uppercase tracking-widest font-black">
                {isAr ? 'أكاديمية المخترعين الصغار للعلوم والتكنولوجيا (STEM)' : 'JUNIOR STEM ELECTRONICS ACADEMY'}
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {isAr ? 'شهادة المخترع الصغير في الإلكترونيات' : 'Junior Electronics Inventor Certificate'}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                {isAr
                  ? 'تشهد الأكاديمية بأن البطل المتميز قد أتم بنجاح بناء ومحاكاة الدوائر الإلكترونية التفاعلية وأظهر شغفاً وعبقرية في التفكير الهندسي:'
                  : 'This is to officially certify that the brilliant young inventor has demonstrated excellence in electronic circuit design and simulation:'}
              </p>

              {/* Editable Name Field */}
              <div className="my-3">
                <input
                  type="text"
                  value={studentName}
                  onChange={e => setStudentName(e.target.value)}
                  className="text-center font-black text-xl sm:text-2xl text-amber-800 bg-transparent border-b-2 border-dashed border-amber-500 pb-1 focus:outline-none focus:border-amber-700 max-w-md mx-auto"
                />
              </div>

              {/* Gold Seal & Stamp */}
              <div className="flex items-center justify-around pt-4 border-t border-amber-300">
                <div className="text-center">
                  <div className="text-xs font-bold text-slate-700">{isAr ? 'الدوائر المنجزة' : 'Projects Completed'}</div>
                  <div className="text-sm font-black text-amber-700">{completedCount} / 50</div>
                </div>

                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 border-4 border-amber-600 shadow-xl flex flex-col items-center justify-center text-amber-950 font-black text-[10px] transform rotate-12">
                  <span>★ GOLD ★</span>
                  <span className="text-[8px]">STEM SEAL</span>
                </div>

                <div className="text-center">
                  <div className="text-xs font-bold text-slate-700">{isAr ? 'التاريخ' : 'Date'}</div>
                  <div className="text-xs font-mono text-slate-600">{new Date().toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition text-xs"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
