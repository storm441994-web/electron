import React from 'react';
import {
  X,
  RotateCw,
  Trash2,
  Copy,
  Sliders,
  Sparkles,
  Zap,
  Info,
  Check
} from 'lucide-react';
import { COMPONENTS_DATA } from '../data/componentsCatalog';
import { sound } from '../utils/audioSynthesizer';

const LED_COLORS = [
  { id: 'red', nameAr: 'أحمر', nameEn: 'Red', color: '#ef4444', glow: 'rgba(239, 68, 68, 0.9)' },
  { id: 'green', nameAr: 'أخضر', nameEn: 'Green', color: '#22c55e', glow: 'rgba(34, 197, 94, 0.9)' },
  { id: 'blue', nameAr: 'أزرق', nameEn: 'Blue', color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.9)' },
  { id: 'yellow', nameAr: 'أصفر', nameEn: 'Yellow', color: '#eab308', glow: 'rgba(234, 179, 8, 0.9)' },
  { id: 'orange', nameAr: 'برتقالي', nameEn: 'Orange', color: '#f97316', glow: 'rgba(249, 115, 22, 0.9)' },
  { id: 'white', nameAr: 'أبيض', nameEn: 'White', color: '#f8fafc', glow: 'rgba(248, 250, 252, 0.9)' },
  { id: 'purple', nameAr: 'بنفسجي', nameEn: 'Purple', color: '#a855f7', glow: 'rgba(168, 85, 247, 0.9)' },
  { id: 'cyan', nameAr: 'سماوي', nameEn: 'Cyan', color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.9)' }
];

const RESISTOR_VALUES = [
  { ohms: 100, label: '100 Ω (بني-أسود-بني)' },
  { ohms: 220, label: '220 Ω (أحمر-أحمر-بني)' },
  { ohms: 330, label: '330 Ω (برتقالي-برتقالي-بني)' },
  { ohms: 470, label: '470 Ω (أصفر-بنفسجي-بني)' },
  { ohms: 1000, label: '1 kΩ (بني-أسود-أحمر)' },
  { ohms: 4700, label: '4.7 kΩ (أصفر-بنفسجي-أحمر)' },
  { ohms: 10000, label: '10 kΩ (بني-أسود-برتقالي)' },
  { ohms: 100000, label: '100 kΩ (بني-أسود-أصفر)' },
  { ohms: 1000000, label: '1 MΩ (بني-أسود-أخضر)' }
];

export default function ComponentInspector({
  selectedComp,
  onUpdateComponent,
  onRotate,
  onDelete,
  onClose,
  interactiveStates,
  onControlChange,
  lang = 'ar'
}) {
  if (!selectedComp) return null;
  const isAr = lang === 'ar';
  const def = COMPONENTS_DATA[selectedComp.type] || {};

  return (
    <div className="absolute top-4 right-4 z-30 w-72 bg-slate-900/95 border border-slate-700/80 rounded-2xl shadow-2xl backdrop-blur-md p-4 text-slate-100 select-none animate-in fade-in zoom-in-95 duration-150">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm">
            ⚙️
          </div>
          <div>
            <h3 className="font-extrabold text-xs text-white">
              {isAr ? def.nameAr : def.nameEn}
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">
              ID: {selectedComp.instanceId}
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Dynamic Properties by Component Type */}
      <div className="space-y-3.5 mb-4">
        {/* 1. LED Color Selector */}
        {selectedComp.type.startsWith('led_') && selectedComp.type !== 'led_rgb' && (
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">
              {isAr ? 'لون المصباح الضوئي:' : 'LED Color:'}
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {LED_COLORS.map(c => {
                const isCurrent = (selectedComp.customColor || def.color) === c.color;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      sound.playClick();
                      onUpdateComponent({
                        ...selectedComp,
                        customColor: c.color,
                        customGlow: c.glow
                      });
                    }}
                    style={{ backgroundColor: c.color }}
                    className={`h-7 rounded-lg border transition transform hover:scale-105 flex items-center justify-center ${
                      isCurrent
                        ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-105'
                        : 'border-slate-700 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {isCurrent && <Check className="w-3.5 h-3.5 text-slate-950 stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Resistor Resistance Selector */}
        {selectedComp.type.startsWith('resistor_') && (
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">
              {isAr ? 'قيمة المقاومة (أوم):' : 'Resistance (Ohms):'}
            </label>
            <select
              value={selectedComp.customResistance || def.resistance || 220}
              onChange={e => {
                sound.playClick();
                onUpdateComponent({
                  ...selectedComp,
                  customResistance: Number(e.target.value)
                });
              }}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-amber-300 font-bold focus:outline-none focus:border-amber-400"
            >
              {RESISTOR_VALUES.map(r => (
                <option key={r.ohms} value={r.ohms}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* 3. Potentiometer percentage */}
        {selectedComp.type === 'potentiometer' && (
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
              <span>{isAr ? 'موضع المنزلق (Wiper):' : 'Potentiometer Wiper:'}</span>
              <span className="text-cyan-400 font-mono">
                {interactiveStates[`pot_${selectedComp.instanceId}`] || 50}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={interactiveStates[`pot_${selectedComp.instanceId}`] || 50}
              onChange={e =>
                onControlChange(`pot_${selectedComp.instanceId}`, Number(e.target.value))
              }
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        )}

        {/* 4. Photoresistor LDR light lux */}
        {selectedComp.type === 'photoresistor_ldr' && (
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
              <span>{isAr ? 'شدة الضوء الساقط:' : 'Ambient Light (Lux):'}</span>
              <span className="text-amber-400 font-mono">
                {interactiveStates[`lux_${selectedComp.instanceId}`] || 50}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={interactiveStates[`lux_${selectedComp.instanceId}`] || 50}
              onChange={e =>
                onControlChange(`lux_${selectedComp.instanceId}`, Number(e.target.value))
              }
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>🌑 {isAr ? 'ظلام' : 'Dark'}</span>
              <span>☀️ {isAr ? 'شمس ساطعة' : 'Bright'}</span>
            </div>
          </div>
        )}

        {/* 5. Ultrasonic distance */}
        {selectedComp.type === 'ultrasonic_hcsr04' && (
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
              <span>{isAr ? 'مسافة العائق المقاسة:' : 'Target Distance:'}</span>
              <span className="text-emerald-400 font-mono font-black">
                {interactiveStates[`dist_${selectedComp.instanceId}`] || 25} cm
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="100"
              value={interactiveStates[`dist_${selectedComp.instanceId}`] || 25}
              onChange={e =>
                onControlChange(`dist_${selectedComp.instanceId}`, Number(e.target.value))
              }
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        )}

        {/* 6. Rotation Angle */}
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
            <span>{isAr ? 'زاوية التدوير:' : 'Rotation Angle:'}</span>
            <span className="text-purple-400 font-mono font-bold">
              {selectedComp.rotation || 0}°
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {[0, 90, 180, 270].map(deg => (
              <button
                key={deg}
                onClick={() => {
                  sound.playClick();
                  onUpdateComponent({ ...selectedComp, rotation: deg });
                }}
                className={`py-1 rounded-lg text-xs font-bold transition ${
                  (selectedComp.rotation || 0) === deg
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {deg}°
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Footer Buttons */}
      <div className="flex gap-2 pt-2.5 border-t border-slate-800">
        <button
          onClick={onRotate}
          className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>{isAr ? 'تدوير (R)' : 'Rotate'}</span>
        </button>

        <button
          onClick={onDelete}
          className="flex-1 py-1.5 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/40 text-rose-300 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
        >
          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
          <span>{isAr ? 'حذف' : 'Delete'}</span>
        </button>
      </div>
    </div>
  );
}
