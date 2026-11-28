import React, { useState } from 'react';
import {
  X,
  Code2,
  Boxes,
  Terminal,
  Copy,
  Check,
  Play,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function CodeBlocksModal({
  isOpen,
  onClose,
  circuit,
  lang = 'ar'
}) {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState('blocks'); // 'blocks' | 'code' | 'serial'
  const [copied, setCopied] = useState(false);
  const [serialInput, setSerialInput] = useState('');
  const [serialLogs, setSerialLogs] = useState([
    '[Arduino] System initialized. Serial communication started at 9600 baud.',
    '[Arduino] Pin modes configured: OUTPUT, INPUT_PULLUP.',
    '[Arduino] Ready for sensor telemetry loop...'
  ]);

  if (!isOpen) return null;

  const arduinoCode = circuit?.arduinoCode || `// Circuit #${circuit?.id || 1}: ${circuit?.titleEn || 'Basic Circuit'}
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(1000);
  digitalWrite(13, LOW);
  delay(1000);
}`;

  const blockCode = circuit?.blockCode || `[عند بدء التشغيل]
  اضبط الدبوس (13) كمخرج
[كرر باستمرار]
  اجعل الدبوس (13) مرتفعاً (HIGH)
  انتظر 1 ثانية
  اجعل الدبوس (13) منخفضاً (LOW)
  انتظر 1 ثانية`;

  const handleCopy = () => {
    navigator.clipboard.writeText(arduinoCode);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendSerial = e => {
    e.preventDefault();
    if (!serialInput.trim()) return;
    setSerialLogs(prev => [
      ...prev,
      `> ${serialInput}`,
      `[Arduino Echo] Command acknowledged: "${serialInput}"`
    ]);
    setSerialInput('');
    sound.playSnap();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-purple-500/40 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-purple-500/20 text-purple-300 font-black px-2 py-0.5 rounded-md border border-purple-500/30">
                  {isAr ? 'بيئة البرمجة' : 'Code Workspace'}
                </span>
                <h2 className="text-base sm:text-lg font-extrabold text-white">
                  {isAr ? circuit?.titleAr : circuit?.titleEn}
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                {isAr ? 'استكشف منطق البلوكات المرئية وأكواد الأردوينو النصية' : 'Explore visual blocks & Arduino C++ code'}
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

        {/* View Mode Tabs: Blocks, C++ Code, Serial Monitor */}
        <div className="bg-slate-950/80 px-6 py-2 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('blocks')}
              className={`px-4 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition ${
                activeTab === 'blocks'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Boxes className="w-4 h-4 text-purple-300" />
              <span>{isAr ? 'البلوكات المرئية (Scratch Blocks)' : 'Visual Blocks'}</span>
            </button>

            <button
              onClick={() => setActiveTab('code')}
              className={`px-4 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition ${
                activeTab === 'code'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Code2 className="w-4 h-4 text-purple-300" />
              <span>{isAr ? 'كود الأردوينو (C++)' : 'Arduino C++'}</span>
            </button>

            <button
              onClick={() => setActiveTab('serial')}
              className={`px-4 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition ${
                activeTab === 'serial'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>{isAr ? 'شاشة المراقبة التسلسلية' : 'Serial Monitor'}</span>
            </button>
          </div>

          {activeTab === 'code' && (
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? 'نسخ الكود' : 'Copy Code')}</span>
            </button>
          )}
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-950 font-mono text-xs">
          {/* 1. Visual Blocks Mode */}
          {activeTab === 'blocks' && (
            <div className="space-y-3 font-sans">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>{isAr ? 'تسلسل البلوكات البرمجية للطفل:' : 'Visual Logic Blocks Flow:'}</span>
                </div>
                <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  {blockCode.split('\n').map((line, idx) => {
                    const isHeader = line.startsWith('[');
                    return (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-xl border font-bold text-xs flex items-center gap-2 ${
                          isHeader
                            ? 'bg-amber-600/20 border-amber-500/40 text-amber-300'
                            : 'bg-indigo-900/30 border-indigo-500/30 text-indigo-200 ml-4'
                        }`}
                      >
                        <span>{isHeader ? '⚙️' : '🔹'}</span>
                        <span>{line}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 2. Pure C++ Code Editor Mode */}
          {activeTab === 'code' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-emerald-400 leading-relaxed overflow-x-auto">
              <pre>{arduinoCode}</pre>
            </div>
          )}

          {/* 3. Serial Monitor Console */}
          {activeTab === 'serial' && (
            <div className="space-y-3 flex flex-col h-full">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex-1 space-y-1.5 overflow-y-auto text-cyan-300 font-mono min-h-[220px]">
                {serialLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed">
                    {log}
                  </div>
                ))}
              </div>

              {/* Serial Send Input Form */}
              <form onSubmit={handleSendSerial} className="flex gap-2">
                <input
                  type="text"
                  value={serialInput}
                  onChange={e => setSerialInput(e.target.value)}
                  placeholder={isAr ? 'أدخل أمراً لإرساله للأردوينو (مثال: START, STATUS)...' : 'Type a command to send...'}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
                />
                <button
                  type="submit"
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition flex items-center gap-1.5"
                >
                  <span>{isAr ? 'إرسال' : 'Send'}</span>
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition text-xs"
          >
            {isAr ? 'تم' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
}
