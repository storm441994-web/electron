import React, { useState, useEffect } from 'react';
import {
  X,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Sparkles,
  CheckCircle2,
  Video,
  Lightbulb,
  Layers,
  Volume2,
  HelpCircle
} from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';
import { COMPONENTS_DATA } from '../data/componentsCatalog';

export default function AnimatedVideoGuide({
  circuit,
  isOpen,
  onClose,
  onLoadCircuit,
  onStartGuidedMode,
  lang = 'ar'
}) {
  const isAr = lang === 'ar';
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(3000); // 3s per step

  const steps = circuit?.animatedSteps || [];
  const currentStep = steps[currentStepIdx] || steps[0] || {};

  // Auto-play timer loop with speech narration
  useEffect(() => {
    let interval = null;
    if (isPlaying && steps.length > 0) {
      interval = setInterval(() => {
        setCurrentStepIdx(prev => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            sound.playCelebration();
            return prev;
          }
          const nextIdx = prev + 1;
          sound.playSnap();
          if (steps[nextIdx]?.descAr) {
            sound.speak(steps[nextIdx].descAr, lang);
          }
          return nextIdx;
        });
      }, playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, steps.length, playbackSpeed, lang]);

  if (!isOpen || !circuit) return null;

  const handleNext = () => {
    if (currentStepIdx < steps.length - 1) {
      sound.playSnap();
      const next = currentStepIdx + 1;
      setCurrentStepIdx(next);
      if (steps[next]?.descAr) sound.speak(steps[next].descAr, lang);
    } else {
      sound.playCelebration();
    }
  };

  const handlePrev = () => {
    if (currentStepIdx > 0) {
      sound.playClick();
      const prev = currentStepIdx - 1;
      setCurrentStepIdx(prev);
      if (steps[prev]?.descAr) sound.speak(steps[prev].descAr, lang);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-indigo-500/40 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-indigo-500/20 text-indigo-300 font-black px-2 py-0.5 rounded-md border border-indigo-500/30">
                  {isAr ? `مشروع #${circuit.id}` : `Project #${circuit.id}`}
                </span>
                <h2 className="text-base sm:text-lg font-extrabold text-white">
                  {isAr ? circuit.titleAr : circuit.titleEn}
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                {isAr ? circuit.taglineAr : circuit.titleEn}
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

        {/* Video Simulation Canvas & Interactive Step View */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
          
          {/* Animated Visual Simulator Frame */}
          <div className="relative aspect-video max-h-72 w-full rounded-2xl bg-slate-950 border-2 border-indigo-500/30 overflow-hidden flex items-center justify-center shadow-inner">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, #818cf8 1.5px, transparent 0)`,
                backgroundSize: '20px 20px'
              }}
            />

            {/* SVG Render of Circuit Components up to current step */}
            <svg className="w-full h-full absolute inset-0">
              {circuit.wires.slice(0, currentStepIdx + 1).map(wire => {
                const compA = circuit.components.find(c => c.instanceId === wire.fromComp);
                const compB = circuit.components.find(c => c.instanceId === wire.toComp);
                if (!compA || !compB) return null;

                const defA = COMPONENTS_DATA[compA.type] || {};
                const defB = COMPONENTS_DATA[compB.type] || {};
                const pinA = (defA.pins || []).find(p => p.id === wire.fromPin);
                const pinB = (defB.pins || []).find(p => p.id === wire.toPin);
                if (!pinA || !pinB) return null;

                const x1 = compA.x * 0.9;
                const y1 = compA.y * 0.7;
                const x2 = compB.x * 0.9;
                const y2 = compB.y * 0.7;

                return (
                  <g key={wire.id}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={wire.color}
                      strokeWidth="5"
                      strokeLinecap="round"
                      className="animate-in fade-in duration-300"
                    />
                    <circle cx={x1} cy={y1} r="4" fill={wire.color} />
                    <circle cx={x2} cy={y2} r="4" fill={wire.color} />
                  </g>
                );
              })}
            </svg>

            {/* Render Component Icons & Labels */}
            <div className="absolute inset-0 p-4 pointer-events-none flex flex-wrap gap-4 items-center justify-around">
              {circuit.components.map(comp => {
                const def = COMPONENTS_DATA[comp.type] || {};
                const isHighlighted = currentStep.highlightComp === comp.instanceId;

                return (
                  <div
                    key={comp.instanceId}
                    className={`p-3 rounded-2xl bg-slate-900 border transition-all duration-300 flex flex-col items-center gap-1.5 shadow-lg ${
                      isHighlighted
                        ? 'border-amber-400 ring-4 ring-amber-400/40 scale-110 shadow-amber-500/20'
                        : 'border-slate-800 opacity-90'
                    }`}
                  >
                    <div className="text-2xl">
                      {def.category === 'power' && '🔋'}
                      {def.category === 'outputs' && '💡'}
                      {def.category === 'inputs' && '🎛️'}
                      {def.category === 'sensors' && '📡'}
                      {def.category === 'semiconductors' && '🔲'}
                      {def.category === 'controllers' && '🤖'}
                      {def.category === 'boards' && '🧱'}
                    </div>
                    <span className="text-[11px] font-bold text-slate-200">
                      {isAr ? def.nameAr : def.nameEn}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Watermark */}
            <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span>{isAr ? 'مشغل الفيديو التفاعلي' : 'Animated Video Guide'}</span>
            </div>
          </div>

          {/* Video Control Bar */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-400">
                {isAr ? `الخطوة ${currentStepIdx + 1} من ${steps.length}` : `Step ${currentStepIdx + 1} of ${steps.length}`}
              </span>
              <div className="flex items-center gap-1.5 flex-1 max-w-xs mx-4">
                {steps.map((_, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setCurrentStepIdx(idx);
                      if (steps[idx]?.descAr) sound.speak(steps[idx].descAr, lang);
                    }}
                    className={`h-2 flex-1 rounded-full cursor-pointer transition-all ${
                      idx === currentStepIdx
                        ? 'bg-amber-400 ring-2 ring-amber-400/40'
                        : idx < currentStepIdx
                        ? 'bg-indigo-500'
                        : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-indigo-400">
                {Math.round(((currentStepIdx + 1) / steps.length) * 100)}%
              </span>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={handlePrev}
                disabled={currentStepIdx === 0}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-800 transition"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={() => {
                  const nextPlay = !isPlaying;
                  setIsPlaying(nextPlay);
                  if (nextPlay && currentStep?.descAr) {
                    sound.speak(currentStep.descAr, lang);
                  }
                }}
                className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition transform active:scale-95"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                <span>{isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause') : (isAr ? 'تشغيل الفيديو التوضيحي' : 'Play Video')}</span>
              </button>

              <button
                onClick={handleNext}
                disabled={currentStepIdx === steps.length - 1}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-800 transition"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Current Step Explanation Card + Voice Button */}
          <div className="bg-gradient-to-r from-indigo-950/60 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 shadow-lg flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>{currentStep.titleAr || (isAr ? `الخطوة ${currentStepIdx + 1}` : `Step ${currentStepIdx + 1}`)}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {currentStep.descAr}
              </p>
            </div>

            <button
              onClick={() => sound.speak(currentStep.descAr, lang)}
              title={isAr ? 'استمع للشرح الصوتي العربي' : 'Listen Narration'}
              className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl shrink-0 transition shadow-lg flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4" />
              <span className="text-xs font-bold hidden sm:inline">{isAr ? 'استمع' : 'Listen'}</span>
            </button>
          </div>

          {/* Scientific Concept & Storyline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4" />
                <span>{isAr ? 'المفهوم العلمي والفيزيائي' : 'STEM Science Concept'}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {circuit.conceptAr}
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isAr ? 'قصة الاختراع الصغير' : 'Kid Storyline'}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {circuit.storyAr}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer: Guided Mode vs Direct Sandbox */}
        <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-between flex-wrap gap-3">
          <button
            onClick={() => {
              if (onStartGuidedMode) onStartGuidedMode(circuit);
              onClose();
              sound.playCelebration();
            }}
            className="px-4 py-2 bg-indigo-950 hover:bg-indigo-900 text-indigo-300 border border-indigo-500/40 rounded-2xl text-xs font-bold transition flex items-center gap-2"
          >
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>{isAr ? 'ابدأ وضع التوصيل الإرشادي على اللوحة (Guided Ghost Mode)' : 'Start Guided Ghost Mode'}</span>
          </button>

          <button
            onClick={() => {
              onLoadCircuit(circuit);
              onClose();
              sound.playCelebration();
            }}
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/30 transition transform active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? 'فتح الدائرة الجاهزة في اللوحة' : 'Load Complete Circuit'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
