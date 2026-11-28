import React, { useState, useRef, useEffect } from 'react';
import { COMPONENTS_DATA } from '../data/componentsCatalog';
import { sound } from '../utils/audioSynthesizer';
import ComponentInspector from './ComponentInspector';
import {
  Sparkles,
  AlertTriangle,
  Flame,
  RotateCw,
  Trash2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  HelpCircle,
  CheckCircle2,
  Layers,
  Volume2
} from 'lucide-react';

export default function CircuitCanvas({
  components,
  wires,
  onUpdateComponents,
  onUpdateWires,
  selectedId,
  onSelect,
  activeWireColor,
  isSimulating,
  simulationResults,
  onControlChange,
  interactiveStates,
  activeCircuit,
  isGuidedMode,
  onToggleGuidedMode,
  lang = 'ar'
}) {
  const isAr = lang === 'ar';
  const canvasRef = useRef(null);

  // Zoom & Pan state
  const [zoom, setZoom] = useState(1.0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  // Wire drawing state
  const [wireStart, setWireStart] = useState(null); // { compId, pinId, x, y }
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredPin, setHoveredPin] = useState(null);

  // Dragging component state
  const [draggingComp, setDraggingComp] = useState(null);

  // Selected wire state
  const [selectedWireId, setSelectedWireId] = useState(null);

  // Guided Mode Step State
  const [guidedStepIdx, setGuidedStepIdx] = useState(0);

  // Calculate absolute pin coordinates given component position and rotation
  const getPinPos = (comp, pinDef) => {
    if (!comp || !pinDef) return { x: 0, y: 0 };
    const def = COMPONENTS_DATA[comp.type] || {};
    const cx = comp.x + (def.width || 60) / 2;
    const cy = comp.y + (def.height || 60) / 2;
    const px = comp.x + pinDef.x;
    const py = comp.y + pinDef.y;

    const angleRad = ((comp.rotation || 0) * Math.PI) / 180;
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);

    const rx = cos * (px - cx) - sin * (py - cy) + cx;
    const ry = sin * (px - cx) + cos * (py - cy) + cy;

    return { x: rx, y: ry };
  };

  // Handle Mouse Move on Canvas
  const handleMouseMove = e => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const rawX = (e.clientX - rect.left - pan.x) / zoom;
    const rawY = (e.clientY - rect.top - pan.y) / zoom;
    setMousePos({ x: rawX, y: rawY });

    // Panning with middle click or space key
    if (isPanning) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      });
      return;
    }

    // Dragging component
    if (draggingComp) {
      const dx = rawX - draggingComp.startMouseX;
      const dy = rawY - draggingComp.startMouseY;
      const newComponents = components.map(c => {
        if (c.instanceId === draggingComp.id) {
          return {
            ...c,
            x: Math.round(draggingComp.startX + dx),
            y: Math.round(draggingComp.startY + dy)
          };
        }
        return c;
      });
      onUpdateComponents(newComponents);
    }
  };

  const handleMouseUp = () => {
    if (draggingComp) setDraggingComp(null);
    if (isPanning) setIsPanning(false);
  };

  // Handle Pin Click to draw wire
  const handlePinClick = (e, comp, pin) => {
    e.stopPropagation();
    sound.playSnap();

    if (!wireStart) {
      // Start drawing wire
      const pos = getPinPos(comp, pin);
      setWireStart({
        compId: comp.instanceId,
        pinId: pin.id,
        x: pos.x,
        y: pos.y
      });
    } else {
      // Complete wire
      if (wireStart.compId === comp.instanceId && wireStart.pinId === pin.id) {
        setWireStart(null);
        return;
      }

      const newWire = {
        id: `wire_${Date.now()}`,
        fromComp: wireStart.compId,
        fromPin: wireStart.pinId,
        toComp: comp.instanceId,
        toPin: pin.id,
        color: activeWireColor
      };

      onUpdateWires([...wires, newWire]);
      setWireStart(null);

      // Check if this fulfills the guided step
      if (isGuidedMode && activeCircuit?.animatedSteps) {
        sound.playStepSuccess();
        setGuidedStepIdx(prev =>
          Math.min(prev + 1, activeCircuit.animatedSteps.length - 1)
        );
      }
    }
  };

  // Render Bezier Curve for Wire
  const renderWirePath = (x1, y1, x2, y2) => {
    const dx = Math.abs(x2 - x1) * 0.5;
    const dy = Math.abs(y2 - y1) * 0.5;
    const cx1 = x1;
    const cy1 = y1 + (y2 > y1 ? dy : -dy);
    const cx2 = x2;
    const cy2 = y2 + (y2 > y1 ? -dy : dy);
    return `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
  };

  const selectedComp = components.find(c => c.instanceId === selectedId);

  // Guided Steps for active circuit
  const guidedSteps = activeCircuit?.animatedSteps || [];
  const currentGuidedStep = guidedSteps[guidedStepIdx] || guidedSteps[0] || {};

  return (
    <div
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseDown={e => {
        if (e.button === 1 || e.altKey) {
          setIsPanning(true);
          setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }
      }}
      onClick={() => {
        onSelect(null);
        setSelectedWireId(null);
        setWireStart(null);
      }}
      className="flex-1 relative overflow-hidden bg-slate-950 select-none cursor-crosshair h-[calc(100vh-105px)]"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.12) 1.5px, transparent 0)`,
        backgroundSize: `${24 * zoom}px ${24 * zoom}px`
      }}
    >
      {/* Zoom / Viewport Controls Floating Overlay */}
      <div className="absolute bottom-4 left-4 z-30 flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 p-1.5 rounded-2xl shadow-xl backdrop-blur-md">
        <button
          onClick={() => setZoom(prev => Math.min(2.0, prev + 0.15))}
          title={isAr ? 'تكبير (+)' : 'Zoom In'}
          className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <span className="text-xs font-mono font-bold text-cyan-400 px-1">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => setZoom(prev => Math.max(0.5, prev - 0.15))}
          title={isAr ? 'تصغير (-)' : 'Zoom Out'}
          className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            setZoom(1.0);
            setPan({ x: 0, y: 0 });
          }}
          title={isAr ? 'إعادة ضبط العرض 100%' : 'Reset View'}
          className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition border-l border-slate-800"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Guided Ghost Mode Banner (When Active) */}
      {isGuidedMode && currentGuidedStep.titleAr && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 max-w-xl w-full px-4">
          <div className="bg-gradient-to-r from-indigo-950/95 via-slate-900/95 to-indigo-950/95 border-2 border-amber-400/80 rounded-2xl p-3 shadow-2xl backdrop-blur-md flex items-center justify-between gap-3 animate-in slide-in-from-top-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xs shrink-0 shadow animate-bounce">
                {guidedStepIdx + 1}
              </div>
              <div>
                <h4 className="text-xs font-black text-amber-300">
                  {currentGuidedStep.titleAr}
                </h4>
                <p className="text-[11px] text-slate-300 line-clamp-1">
                  {currentGuidedStep.descAr}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => sound.speak(currentGuidedStep.descAr, lang)}
                title={isAr ? 'استمع للشرح الصوتي' : 'Listen Narration'}
                className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition shadow"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                onClick={onToggleGuidedMode}
                className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
              >
                {isAr ? 'إغلاق الإرشاد' : 'Exit Guide'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transform Container for Zoom and Pan */}
      <div
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0'
        }}
        className="w-full h-full relative"
      >
        {/* SVG Layer for Wires, Ghost Paths, and Glow Aura */}
        <svg className="w-full h-full absolute inset-0 pointer-events-none z-10">
          <defs>
            <filter id="glow-led" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glow-wire" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Ghost / Target Guided Wires (Dashed Glowing Lines) */}
          {isGuidedMode &&
            activeCircuit?.wires?.map(gw => {
              const compA = components.find(c => c.instanceId === gw.fromComp);
              const compB = components.find(c => c.instanceId === gw.toComp);
              if (!compA || !compB) return null;

              const defA = COMPONENTS_DATA[compA.type] || {};
              const defB = COMPONENTS_DATA[compB.type] || {};
              const pinA = (defA.pins || []).find(p => p.id === gw.fromPin);
              const pinB = (defB.pins || []).find(p => p.id === gw.toPin);
              if (!pinA || !pinB) return null;

              const posA = getPinPos(compA, pinA);
              const posB = getPinPos(compB, pinB);

              return (
                <g key={`ghost_${gw.id}`}>
                  <path
                    d={renderWirePath(posA.x, posA.y, posB.x, posB.y)}
                    fill="none"
                    stroke={gw.color}
                    strokeWidth="5"
                    strokeDasharray="8 6"
                    opacity="0.6"
                    className="animate-pulse"
                  />
                </g>
              );
            })}

          {/* Real Wires */}
          {wires.map(wire => {
            const compA = components.find(c => c.instanceId === wire.fromComp);
            const compB = components.find(c => c.instanceId === wire.toComp);
            if (!compA || !compB) return null;

            const defA = COMPONENTS_DATA[compA.type] || {};
            const defB = COMPONENTS_DATA[compB.type] || {};
            const pinA = (defA.pins || []).find(p => p.id === wire.fromPin);
            const pinB = (defB.pins || []).find(p => p.id === wire.toPin);
            if (!pinA || !pinB) return null;

            const posA = getPinPos(compA, pinA);
            const posB = getPinPos(compB, pinB);
            const pathD = renderWirePath(posA.x, posA.y, posB.x, posB.y);
            const isSelected = selectedWireId === wire.id;

            return (
              <g key={wire.id} className="pointer-events-auto cursor-pointer">
                <path
                  d={pathD}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="16"
                  onClick={e => {
                    e.stopPropagation();
                    setSelectedWireId(wire.id);
                    onSelect(null);
                  }}
                />
                <path
                  d={pathD}
                  fill="none"
                  stroke="rgba(0, 0, 0, 0.4)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d={pathD}
                  fill="none"
                  stroke={isSelected ? '#38bdf8' : wire.color}
                  strokeWidth={isSelected ? '6' : '4.5'}
                  strokeLinecap="round"
                  filter={isSimulating ? 'url(#glow-wire)' : undefined}
                />
                {isSimulating && (
                  <circle r="3.5" fill="#ffffff">
                    <animateMotion
                      path={pathD}
                      dur="1.2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Temporary Wire while drawing */}
          {wireStart && (
            <g>
              <path
                d={renderWirePath(wireStart.x, wireStart.y, mousePos.x, mousePos.y)}
                fill="none"
                stroke={activeWireColor}
                strokeWidth="4"
                strokeDasharray="6 4"
                strokeLinecap="round"
                className="animate-pulse"
              />
              <circle cx={mousePos.x} cy={mousePos.y} r="5" fill={activeWireColor} />
            </g>
          )}
        </svg>

        {/* Placed Components */}
        {components.map(comp => {
          const def = COMPONENTS_DATA[comp.type];
          if (!def) return null;

          const isSelected = selectedId === comp.instanceId;
          const compState = (simulationResults.componentStates || {})[comp.instanceId] || {};

          return (
            <div
              key={comp.instanceId}
              onClick={e => {
                e.stopPropagation();
                onSelect(comp.instanceId);
                setSelectedWireId(null);
              }}
              onMouseDown={e => {
                if (e.target.dataset.pin) return;
                setDraggingComp({
                  id: comp.instanceId,
                  startMouseX: mousePos.x,
                  startMouseY: mousePos.y,
                  startX: comp.x,
                  startY: comp.y
                });
              }}
              style={{
                left: `${comp.x}px`,
                top: `${comp.y}px`,
                width: `${def.width || 80}px`,
                height: `${def.height || 80}px`,
                transform: `rotate(${comp.rotation || 0}deg)`,
                transformOrigin: 'center center'
              }}
              className={`absolute select-none cursor-move z-20 group ${
                isSelected
                  ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-950 shadow-2xl'
                  : ''
              }`}
            >
              <div className="w-full h-full relative">
                {renderComponentBody(comp, def, compState, isSimulating, onControlChange, interactiveStates, isAr)}

                {/* Overload Burn Animation */}
                {compState.isBurned && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-xl backdrop-blur-sm z-30 animate-pulse border-2 border-rose-500">
                    <Flame className="w-8 h-8 text-rose-500 animate-bounce" />
                    <span className="text-[10px] font-black text-rose-300 px-1 text-center">
                      {isAr ? 'احترق العنصر!' : 'Overload!'}
                    </span>
                  </div>
                )}

                {/* Pin Terminal Points with Magnetic Halo */}
                {(def.pins || []).map(pin => {
                  const isHovered =
                    hoveredPin?.compId === comp.instanceId && hoveredPin?.pinId === pin.id;
                  const isStartPin =
                    wireStart?.compId === comp.instanceId && wireStart?.pinId === pin.id;

                  return (
                    <div
                      key={pin.id}
                      data-pin="true"
                      onClick={e => handlePinClick(e, comp, pin)}
                      onMouseEnter={() =>
                        setHoveredPin({ compId: comp.instanceId, pinId: pin.id })
                      }
                      onMouseLeave={() => setHoveredPin(null)}
                      style={{
                        left: `${pin.x}px`,
                        top: `${pin.y}px`,
                        transform: 'translate(-50%, -50%)'
                      }}
                      title={`${isAr ? pin.nameAr : pin.nameEn} (${pin.id})`}
                      className={`absolute w-4 h-4 rounded-full cursor-pointer transition-all duration-150 z-30 flex items-center justify-center ${
                        isStartPin
                          ? 'bg-amber-400 ring-4 ring-amber-400/50 scale-125'
                          : isHovered
                          ? 'bg-emerald-400 ring-4 ring-emerald-400/50 scale-125'
                          : 'bg-slate-700 hover:bg-emerald-400 border border-slate-900 ring-1 ring-slate-500/50 shadow-md'
                      }`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Component Inspector Panel (When a component is clicked) */}
      {selectedComp && (
        <ComponentInspector
          selectedComp={selectedComp}
          onUpdateComponent={updated => {
            onUpdateComponents(
              components.map(c => (c.instanceId === updated.instanceId ? updated : c))
            );
          }}
          onRotate={() => {
            onUpdateComponents(
              components.map(c =>
                c.instanceId === selectedComp.instanceId
                  ? { ...c, rotation: ((c.rotation || 0) + 90) % 360 }
                  : c
              )
            );
          }}
          onDelete={() => {
            onUpdateComponents(components.filter(c => c.instanceId !== selectedComp.instanceId));
            onUpdateWires(
              wires.filter(
                w =>
                  w.fromComp !== selectedComp.instanceId &&
                  w.toComp !== selectedComp.instanceId
              )
            );
            onSelect(null);
          }}
          onClose={() => onSelect(null)}
          interactiveStates={interactiveStates}
          onControlChange={onControlChange}
          lang={lang}
        />
      )}
    </div>
  );
}

// Function to render component bodies
function renderComponentBody(comp, def, state, isSimulating, onControlChange, interactiveStates, isAr) {
  const type = comp.type;
  const customColor = comp.customColor || def.color;

  // 1. Coin Cell 3V
  if (type === 'coin_cell_3v') {
    return (
      <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-300 via-slate-400 to-slate-500 border-2 border-slate-200 shadow-xl flex flex-col items-center justify-center text-slate-800 font-black">
        <span className="text-xs">CR2032</span>
        <span className="text-[10px] text-slate-700">3V (+)</span>
      </div>
    );
  }

  // 2. 9V Battery
  if (type === 'battery_9v') {
    return (
      <div className="w-full h-full rounded-2xl bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 border-2 border-amber-500/80 shadow-2xl p-2 flex flex-col justify-between text-white">
        <div className="flex justify-between px-1">
          <span className="w-4 h-4 rounded-full bg-rose-600 flex items-center justify-center text-[9px] font-black">+</span>
          <span className="w-4 h-4 rounded-sm bg-slate-700 flex items-center justify-center text-[9px] font-black">-</span>
        </div>
        <div className="text-center">
          <div className="text-xs font-black text-amber-400 tracking-wider">9V POWER</div>
          <div className="text-[9px] text-slate-400">HEAVY DUTY</div>
        </div>
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" />
      </div>
    );
  }

  // 3. AA Battery Pack
  if (type === 'battery_aa_pack') {
    return (
      <div className="w-full h-full rounded-xl bg-slate-900 border-2 border-slate-700 p-1.5 flex flex-col justify-between shadow-xl">
        <div className="flex justify-around items-center h-full">
          <div className="w-5 h-14 bg-gradient-to-b from-blue-600 via-slate-200 to-blue-600 rounded-md border border-slate-900" />
          <div className="w-5 h-14 bg-gradient-to-b from-blue-600 via-slate-200 to-blue-600 rounded-md border border-slate-900" />
          <div className="w-5 h-14 bg-gradient-to-b from-blue-600 via-slate-200 to-blue-600 rounded-md border border-slate-900" />
        </div>
        <div className="text-[9px] text-center font-bold text-slate-300">4.5V (3x AA)</div>
      </div>
    );
  }

  // 4. Bench Power Supply
  if (type === 'bench_power') {
    return (
      <div className="w-full h-full rounded-xl bg-slate-900 border-2 border-cyan-500/60 p-2 shadow-2xl flex flex-col justify-between text-white">
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-1 text-center font-mono text-cyan-400 text-xs font-black">
          5.00 V | 1.20 A
        </div>
        <div className="flex justify-between px-2 text-[10px] font-bold">
          <span className="text-rose-400">(+) 5V</span>
          <span className="text-slate-400">GND (-)</span>
        </div>
      </div>
    );
  }

  // 5. Breadboards
  if (type === 'breadboard_half' || type === 'breadboard_mini') {
    return (
      <div className="w-full h-full rounded-2xl bg-slate-100 border-2 border-slate-300 shadow-2xl p-2 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[8px] font-bold px-2 py-0.5 bg-slate-200/80 rounded">
          <span className="text-rose-600">+ + + + + + + + + +</span>
          <span className="text-blue-600">- - - - - - - - - -</span>
        </div>
        <div className="grid grid-cols-10 gap-1 my-1 px-1">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-400/80 mx-auto" />
          ))}
        </div>
        <div className="flex items-center justify-between text-[8px] font-bold px-2 py-0.5 bg-slate-200/80 rounded">
          <span className="text-rose-600">+ + + + + + + + + +</span>
          <span className="text-blue-600">- - - - - - - - - -</span>
        </div>
      </div>
    );
  }

  // 6. 5mm LEDs
  if (type.startsWith('led_') && type !== 'led_rgb') {
    const isLit = state.isLit;
    const color = customColor || '#ef4444';
    const brightness = state.brightness !== undefined ? state.brightness : 1.0;

    return (
      <div className="w-full h-full flex flex-col items-center justify-between relative">
        {isLit && (
          <div
            style={{
              backgroundColor: color,
              boxShadow: `0 0 ${25 * brightness}px ${12 * brightness}px ${color}`,
              opacity: brightness
            }}
            className="absolute top-2 w-7 h-7 rounded-full animate-pulse pointer-events-none"
          />
        )}
        <div
          style={{
            backgroundColor: isLit ? color : '#475569',
            borderColor: color
          }}
          className="w-8 h-9 rounded-t-full border-2 shadow-lg transition-all duration-200"
        />
        <div className="w-full flex justify-around px-2 text-[8px] text-slate-400 font-bold">
          <span>+</span>
          <span>-</span>
        </div>
      </div>
    );
  }

  // 7. RGB LED
  if (type === 'led_rgb') {
    const isLit = state.isLit;
    const color = state.color || 'rgb(200, 200, 200)';
    return (
      <div className="w-full h-full flex flex-col items-center justify-between relative">
        {isLit && (
          <div
            style={{
              backgroundColor: color,
              boxShadow: `0 0 30px 14px ${color}`
            }}
            className="absolute top-2 w-9 h-9 rounded-full opacity-90 animate-pulse pointer-events-none"
          />
        )}
        <div
          style={{
            backgroundColor: isLit ? color : '#334155',
            borderColor: '#94a3b8'
          }}
          className="w-10 h-10 rounded-t-full border-2 shadow-xl"
        />
        <div className="flex justify-between w-full px-1 text-[8px] text-slate-300 font-bold">
          <span className="text-rose-500">R</span>
          <span className="text-slate-400">-</span>
          <span className="text-emerald-500">G</span>
          <span className="text-blue-500">B</span>
        </div>
      </div>
    );
  }

  // 8. Piezo Buzzer
  if (type === 'buzzer') {
    return (
      <div className="w-full h-full rounded-full bg-slate-900 border-2 border-slate-700 flex flex-col items-center justify-center text-slate-300 shadow-xl relative">
        {state.soundPlaying && (
          <div className="absolute inset-0 rounded-full border-4 border-amber-400 animate-ping opacity-75" />
        )}
        <Volume2 className={`w-6 h-6 ${state.soundPlaying ? 'text-amber-400 animate-bounce' : 'text-slate-500'}`} />
        <span className="text-[9px] font-bold mt-1">BUZZER</span>
      </div>
    );
  }

  // 9. DC Motor
  if (type === 'dc_motor') {
    return (
      <div className="w-full h-full rounded-2xl bg-gradient-to-r from-slate-300 via-slate-100 to-slate-300 border-2 border-slate-400 shadow-xl flex items-center justify-center p-2 relative overflow-hidden">
        <div
          className={`w-14 h-14 rounded-full border-4 border-dashed border-amber-500 flex items-center justify-center ${
            state.isSpinning ? 'animate-spin' : ''
          }`}
        >
          <div className="w-3 h-3 rounded-full bg-slate-800" />
        </div>
      </div>
    );
  }

  // 10. Servo Motor 9g
  if (type === 'servo_motor') {
    const angle = state.angle || 0;
    return (
      <div className="w-full h-full rounded-xl bg-blue-600 border-2 border-blue-400 p-1.5 flex flex-col justify-between shadow-xl text-white">
        <div className="text-[9px] font-bold text-center">SERVO 9g</div>
        <div className="w-8 h-8 mx-auto relative flex items-center justify-center">
          <div
            style={{ transform: `rotate(${angle}deg)` }}
            className="w-10 h-2 bg-white rounded-full transition-transform duration-300 absolute shadow-md"
          />
          <div className="w-3 h-3 rounded-full bg-slate-900 relative z-10" />
        </div>
        <div className="text-[8px] text-center">{angle}°</div>
      </div>
    );
  }

  // 11. Ultrasonic HC-SR04
  if (type === 'ultrasonic_hcsr04') {
    const dist = interactiveStates[`dist_${comp.instanceId}`] || 25;
    return (
      <div className="w-full h-full rounded-xl bg-cyan-950 border-2 border-cyan-500/80 p-1.5 flex flex-col justify-between shadow-xl text-cyan-200">
        <div className="flex justify-around items-center">
          <div className="w-7 h-7 rounded-full bg-slate-800 border-2 border-cyan-400 flex items-center justify-center text-[8px] font-black">
            T
          </div>
          <div className="w-7 h-7 rounded-full bg-slate-800 border-2 border-cyan-400 flex items-center justify-center text-[8px] font-black">
            R
          </div>
        </div>
        <div className="flex items-center gap-1 bg-slate-900/90 rounded px-1">
          <input
            type="range"
            min="2"
            max="100"
            value={dist}
            onChange={e => onControlChange(`dist_${comp.instanceId}`, Number(e.target.value))}
            className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-[8px] font-mono whitespace-nowrap">{dist}cm</span>
        </div>
      </div>
    );
  }

  // 12. Photoresistor LDR
  if (type === 'photoresistor_ldr') {
    const lux = interactiveStates[`lux_${comp.instanceId}`] || 50;
    return (
      <div className="w-full h-full rounded-xl bg-amber-950 border-2 border-amber-500/80 p-1 flex flex-col justify-between shadow-xl text-amber-200">
        <div className="text-[9px] font-bold text-center">☀️ LDR</div>
        <div className="w-6 h-6 mx-auto rounded-full bg-amber-600 border-2 border-amber-300 flex items-center justify-center text-xs">
          ~
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={lux}
          onChange={e => onControlChange(`lux_${comp.instanceId}`, Number(e.target.value))}
          className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    );
  }

  // 13. Pushbutton
  if (type === 'pushbutton') {
    const isPressed = interactiveStates[`btn_${comp.instanceId}`] || false;
    return (
      <div className="w-full h-full rounded-xl bg-slate-900 border-2 border-slate-700 p-2 flex items-center justify-center shadow-xl">
        <button
          onMouseDown={() => {
            sound.playClick();
            onControlChange(`btn_${comp.instanceId}`, true);
          }}
          onMouseUp={() => onControlChange(`btn_${comp.instanceId}`, false)}
          className={`w-8 h-8 rounded-full transition-transform duration-75 shadow-md flex items-center justify-center font-bold text-[9px] text-white ${
            isPressed
              ? 'bg-rose-700 scale-90 ring-4 ring-rose-500/50'
              : 'bg-rose-500 hover:bg-rose-400'
          }`}
        >
          PUSH
        </button>
      </div>
    );
  }

  // 14. Slide Switch
  if (type === 'slide_switch') {
    const isOn = interactiveStates[`switch_${comp.instanceId}`] !== false;
    return (
      <div className="w-full h-full rounded-xl bg-slate-900 border-2 border-slate-700 p-1 flex flex-col justify-between shadow-xl">
        <div
          onClick={() => {
            sound.playClick();
            onControlChange(`switch_${comp.instanceId}`, !isOn);
          }}
          className="w-full h-6 bg-slate-950 rounded-lg p-0.5 flex items-center cursor-pointer border border-slate-800"
        >
          <div
            className={`w-6 h-5 rounded-md bg-amber-400 transition-all transform shadow ${
              isOn ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </div>
        <div className="text-[8px] text-center text-slate-400 font-bold">
          {isOn ? 'ON' : 'OFF'}
        </div>
      </div>
    );
  }

  // 15. Potentiometer
  if (type === 'potentiometer') {
    const val = interactiveStates[`pot_${comp.instanceId}`] || 50;
    return (
      <div className="w-full h-full rounded-2xl bg-slate-900 border-2 border-blue-500/60 p-1.5 flex flex-col justify-between shadow-xl text-blue-200">
        <div className="text-[9px] font-bold text-center">10kΩ POT</div>
        <input
          type="range"
          min="0"
          max="100"
          value={val}
          onChange={e => onControlChange(`pot_${comp.instanceId}`, Number(e.target.value))}
          className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
        />
        <div className="text-[8px] text-center font-mono">{val}%</div>
      </div>
    );
  }

  // 16. Resistors
  if (type.startsWith('resistor_')) {
    const resistance = comp.customResistance || def.resistance || 220;
    return (
      <div className="w-full h-full flex flex-col items-center justify-center">
        <div className="w-12 h-3.5 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-around px-1 shadow">
          <div className="w-1 h-3.5 bg-rose-600" />
          <div className="w-1 h-3.5 bg-rose-600" />
          <div className="w-1 h-3.5 bg-amber-800" />
          <div className="w-1 h-3.5 bg-amber-500" />
        </div>
        <span className="text-[8px] font-mono text-slate-400 font-bold mt-0.5">
          {resistance >= 1000 ? `${resistance / 1000}kΩ` : `${resistance}Ω`}
        </span>
      </div>
    );
  }

  // 17. 555 Timer IC
  if (type === 'timer_555') {
    return (
      <div className="w-full h-full rounded-lg bg-slate-900 border-2 border-slate-700 p-1 flex flex-col justify-between text-slate-200 shadow-2xl">
        <div className="w-2.5 h-1.5 bg-slate-950 rounded-b-full mx-auto" />
        <div className="text-[10px] font-black text-center text-amber-400">NE555P</div>
        <div className="text-[8px] text-center text-slate-500">TIMER IC</div>
      </div>
    );
  }

  // 18. 8-NeoPixel Strip
  if (type === 'neopixel_strip') {
    const pixels = state.pixels || [
      '#ef4444', '#f97316', '#eab308', '#22c55e',
      '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'
    ];
    return (
      <div className="w-full h-full rounded-xl bg-slate-900 border-2 border-purple-500 p-1.5 flex items-center justify-around shadow-2xl">
        {pixels.map((pColor, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: state.isPowered ? pColor : '#334155',
              boxShadow: state.isPowered ? `0 0 10px ${pColor}` : 'none'
            }}
            className="w-4 h-4 rounded-full border border-slate-700 transition-all duration-150"
          />
        ))}
      </div>
    );
  }

  // 19. 16x2 LCD
  if (type === 'lcd_16x2') {
    return (
      <div className="w-full h-full rounded-xl bg-emerald-950 border-2 border-emerald-500/80 p-2 flex flex-col justify-between shadow-2xl text-emerald-300 font-mono">
        <div className="bg-emerald-900/60 p-1 rounded border border-emerald-700 text-[10px] leading-tight">
          <div>{state.line1 || 'TinkerCircuits'}</div>
          <div>{state.line2 || 'Ready...'}</div>
        </div>
      </div>
    );
  }

  // 20. Arduino Uno R3
  if (type === 'arduino_uno') {
    return (
      <div className="w-full h-full rounded-2xl bg-cyan-900 border-2 border-cyan-500 shadow-2xl p-2 flex flex-col justify-between text-white select-none">
        <div className="flex justify-between items-center text-[9px] font-mono bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
          <span>~D13..D2 (DIGITAL)</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div className="flex justify-between items-center my-1">
          <div className="w-10 h-8 bg-slate-300 rounded border border-slate-400 flex items-center justify-center text-[7px] text-slate-900 font-bold">
            USB
          </div>
          <div className="text-center">
            <div className="text-xs font-black tracking-wider text-cyan-200">ARDUINO</div>
            <div className="text-[8px] text-cyan-400">UNO R3 (ATmega328P)</div>
          </div>
          <div className="w-6 h-6 bg-slate-950 rounded border border-slate-700" />
        </div>
        <div className="flex justify-between items-center text-[8px] font-mono bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
          <span>POWER 5V / GND</span>
          <span>A0..A5 (ANALOG)</span>
        </div>
      </div>
    );
  }

  // 21. BBC micro:bit
  if (type === 'microbit') {
    const diceNumber = state.diceNumber || 6;
    return (
      <div className="w-full h-full rounded-2xl bg-slate-900 border-2 border-yellow-500 shadow-2xl p-2 flex flex-col justify-between text-white select-none">
        <div className="flex justify-between items-center text-[8px] font-black text-yellow-400">
          <span>micro:bit</span>
          <span className="font-mono text-amber-300">🎲 {diceNumber}</span>
        </div>
        <div className="grid grid-cols-5 gap-1 mx-auto my-1">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-rose-600/80 animate-pulse" />
          ))}
        </div>
        <div className="flex justify-between text-[7px] font-mono text-yellow-400 border-t border-yellow-500/40 pt-0.5">
          <span>P0</span>
          <span>P1</span>
          <span>P2</span>
          <span>3V</span>
          <span>GND</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded-xl bg-slate-900 border-2 border-slate-700 p-2 flex flex-col items-center justify-center text-slate-300 shadow-lg">
      <span className="text-xs font-bold">{def.nameAr}</span>
    </div>
  );
}
