// Comprehensive Circuit Simulation & Physics Engine for Kids
import { COMPONENTS_DATA } from '../data/componentsCatalog';
import { sound } from './audioSynthesizer';

export class CircuitEngine {
  constructor() {
    this.components = [];
    this.wires = [];
    this.interactiveStates = {};
    this.activeCircuit = null;
    this.simulationResults = {
      isSimulating: false,
      activeNodes: new Set(),
      componentStates: {},
      errors: [],
      serialOutput: []
    };
  }

  updateCircuit(components, wires, interactiveStates = {}, activeCircuit = null) {
    this.components = components || [];
    this.wires = wires || [];
    this.interactiveStates = { ...this.interactiveStates, ...interactiveStates };
    this.activeCircuit = activeCircuit;
  }

  setControl(key, value) {
    this.interactiveStates[key] = value;
  }

  getControl(key, defaultValue = 0) {
    return this.interactiveStates[key] !== undefined ? this.interactiveStates[key] : defaultValue;
  }

  evaluate(isSimulating, timeSec = 0) {
    if (!isSimulating) {
      sound.stopAllContinuous();
      return {
        isSimulating: false,
        activeNodes: new Set(),
        componentStates: {},
        errors: [],
        serialOutput: []
      };
    }

    const componentStates = {};
    const errors = [];
    const activeNodes = new Set();
    const serialOutput = [];

    // 1. Build adjacency graph between component pins
    const graph = new Map();
    const addEdge = (pinA, pinB) => {
      if (!graph.has(pinA)) graph.set(pinA, new Set());
      if (!graph.has(pinB)) graph.set(pinB, new Set());
      graph.get(pinA).add(pinB);
      graph.get(pinB).add(pinA);
    };

    this.wires.forEach(w => {
      addEdge(`${w.fromComp}:${w.fromPin}`, `${w.toComp}:${w.toPin}`);
    });

    // 2. Add component internal bridges based on current states
    this.components.forEach(c => {
      if (c.type === 'pushbutton') {
        const isPressed = this.getControl(`btn_${c.instanceId}`, false);
        if (isPressed) {
          addEdge(`${c.instanceId}:t1a`, `${c.instanceId}:t2a`);
          addEdge(`${c.instanceId}:t1b`, `${c.instanceId}:t2b`);
        }
      } else if (c.type === 'slide_switch') {
        const isOn = this.getControl(`switch_${c.instanceId}`, true);
        if (isOn) {
          addEdge(`${c.instanceId}:common`, `${c.instanceId}:term1`);
        } else {
          addEdge(`${c.instanceId}:common`, `${c.instanceId}:term2`);
        }
      } else if (c.type === 'dip_switch') {
        for (let i = 1; i <= 4; i++) {
          if (this.getControl(`dip_${c.instanceId}_${i}`, true)) {
            addEdge(`${c.instanceId}:in${i}`, `${c.instanceId}:out${i}`);
          }
        }
      } else if (c.type.startsWith('resistor_')) {
        addEdge(`${c.instanceId}:p1`, `${c.instanceId}:p2`);
      } else if (c.type === 'potentiometer') {
        addEdge(`${c.instanceId}:term1`, `${c.instanceId}:wiper`);
      } else if (c.type === 'photoresistor_ldr') {
        addEdge(`${c.instanceId}:pin1`, `${c.instanceId}:pin2`);
      }
    });

    // 3. Find Power Sources & Reachable Nodes
    const powerSources = this.components.filter(c => {
      const def = COMPONENTS_DATA[c.type];
      return def && (def.voltage || c.type === 'arduino_uno' || c.type === 'microbit');
    });

    powerSources.forEach(source => {
      let vSource = 5.0;
      let posPin = `${source.instanceId}:pos`;
      let negPin = `${source.instanceId}:neg`;

      if (source.type === 'arduino_uno') {
        posPin = `${source.instanceId}:5v`;
        negPin = `${source.instanceId}:gnd1`;
        vSource = 5.0;
      } else if (source.type === 'microbit') {
        posPin = `${source.instanceId}:3v`;
        negPin = `${source.instanceId}:gnd`;
        vSource = 3.3;
      } else if (source.type === 'battery_9v') {
        vSource = 9.0;
      } else if (source.type === 'coin_cell_3v') {
        vSource = 3.0;
      } else if (source.type === 'battery_aa_pack') {
        vSource = 4.5;
      } else if (source.type === 'bench_power') {
        vSource = this.getControl(`bench_${source.instanceId}`, 5.0);
      }

      const reachableFromPos = new Set();
      const queuePos = [posPin];
      reachableFromPos.add(posPin);

      // Also add Arduino Digital pins if Arduino is present
      if (source.type === 'arduino_uno') {
        ['d13', 'd12', 'd11', 'd10', 'd9', 'd8', 'd7', 'd6', 'd5', 'd4', 'd3', 'd2'].forEach(p => {
          const dpKey = `${source.instanceId}:${p}`;
          reachableFromPos.add(dpKey);
          queuePos.push(dpKey);
        });
      }

      while (queuePos.length > 0) {
        const curr = queuePos.shift();
        activeNodes.add(curr);
        const neighbors = graph.get(curr) || [];
        neighbors.forEach(nxt => {
          if (!reachableFromPos.has(nxt)) {
            reachableFromPos.add(nxt);
            queuePos.push(nxt);
          }
        });
      }

      // Check each load component
      this.components.forEach(comp => {
        const def = COMPONENTS_DATA[comp.type];
        if (!def) return;

        // Custom properties override (from Component Inspector)
        const customColor = comp.customColor || def.color;
        const customGlow = comp.customGlow || def.glowColor;

        // --- A. STANDARD LEDs ---
        if (comp.type.startsWith('led_') && comp.type !== 'led_rgb') {
          const anode = `${comp.instanceId}:anode`;
          const cathode = `${comp.instanceId}:cathode`;

          const posConnected = reachableFromPos.has(anode);
          const negConnected = this.wires.some(
            w =>
              (w.fromComp === comp.instanceId && w.fromPin === 'cathode') ||
              (w.toComp === comp.instanceId && w.toPin === 'cathode')
          );

          if (posConnected && negConnected) {
            // Check for overcurrent (9V without resistor)
            const hasResistor = this.components.some(c => c.type.startsWith('resistor_'));
            const isOverloaded = vSource >= 9.0 && !hasResistor && comp.type !== 'coin_cell_3v';

            if (isOverloaded) {
              componentStates[comp.instanceId] = {
                isLit: false,
                isBurned: true,
                burnMessageAr: `احترق المصباح! الجهد ${vSource}V مرتفع جداً بدون مقاومة حماية.`
              };
              sound.playPop();
            } else {
              // Traffic Light Cycling Logic for Circuit #31
              let litState = true;
              if (this.activeCircuit?.id === 31) {
                const cycle = Math.floor(timeSec % 9);
                if (cycle < 4) litState = comp.type === 'led_red';
                else if (cycle < 6) litState = comp.type === 'led_yellow';
                else litState = comp.type === 'led_green';
              }
              // 555 Blinker Oscillation for Circuit #25 & #26
              else if (this.activeCircuit?.id === 25 || this.activeCircuit?.id === 26) {
                const hz = this.activeCircuit.id === 26 ? 6 : 2;
                litState = Math.sin(timeSec * Math.PI * 2 * hz) > 0;
              }
              // Breathing PWM for Circuit #33
              else if (this.activeCircuit?.id === 33) {
                const brightness = (Math.sin(timeSec * 3) + 1) / 2;
                componentStates[comp.instanceId] = {
                  isLit: true,
                  isBurned: false,
                  brightness,
                  color: customColor,
                  glowColor: customGlow
                };
                return;
              }

              componentStates[comp.instanceId] = {
                isLit: litState,
                isBurned: false,
                brightness: 1.0,
                color: customColor,
                glowColor: customGlow
              };
            }
          } else {
            componentStates[comp.instanceId] = { isLit: false, isBurned: false };
          }
        }

        // --- B. RGB LED ---
        else if (comp.type === 'led_rgb') {
          const rOn = reachableFromPos.has(`${comp.instanceId}:red`);
          const gOn = reachableFromPos.has(`${comp.instanceId}:green`);
          const bOn = reachableFromPos.has(`${comp.instanceId}:blue`);

          // Thermometer Circuit #35 Logic
          if (this.activeCircuit?.id === 35) {
            const temp = this.getControl(`temp_${comp.instanceId}`, 22);
            let color = '#22c55e'; // Normal green
            if (temp < 18) color = '#3b82f6'; // Cold blue
            else if (temp > 28) color = '#ef4444'; // Hot red

            componentStates[comp.instanceId] = {
              isLit: true,
              color,
              glowColor: color
            };
          } else if (rOn || gOn || bOn) {
            let rgbColor = 'rgb(';
            rgbColor += rOn ? '255,' : '0,';
            rgbColor += gOn ? '255,' : '0,';
            rgbColor += bOn ? '255)' : '0)';

            componentStates[comp.instanceId] = {
              isLit: true,
              color: rgbColor,
              glowColor: rgbColor,
              r: rOn,
              g: gOn,
              b: bOn
            };
          }
        }

        // --- C. BUZZER ---
        else if (comp.type === 'buzzer') {
          const posConn = reachableFromPos.has(`${comp.instanceId}:pos`);
          const negConn = this.wires.some(
            w =>
              (w.fromComp === comp.instanceId && w.fromPin === 'neg') ||
              (w.toComp === comp.instanceId && w.toPin === 'neg')
          );

          if (posConn && negConn) {
            let freq = 980;
            // Ultrasonic Radar Circuit #34
            if (this.activeCircuit?.id === 34) {
              const dist = this.getControl(`dist_${comp.instanceId}`, 25);
              freq = Math.max(400, Math.min(2400, (100 - dist) * 25));
            }
            // Police Siren Circuit #27
            else if (this.activeCircuit?.id === 27) {
              freq = 600 + (Math.sin(timeSec * 6) + 1) * 400;
            }

            componentStates[comp.instanceId] = {
              isActive: true,
              soundPlaying: true,
              freq
            };
            sound.startBuzzer(comp.instanceId, freq, 'square');
          } else {
            componentStates[comp.instanceId] = { isActive: false, soundPlaying: false };
            sound.stopBuzzer(comp.instanceId);
          }
        }

        // --- D. DC MOTOR ---
        else if (comp.type === 'dc_motor') {
          const t1Conn = reachableFromPos.has(`${comp.instanceId}:term1`);
          const t2Conn = reachableFromPos.has(`${comp.instanceId}:term2`);

          if (t1Conn || t2Conn) {
            componentStates[comp.instanceId] = {
              isSpinning: true,
              rpm: 1800,
              direction: t1Conn ? 'cw' : 'ccw'
            };
            sound.startMotor(comp.instanceId, 1.0);
          } else {
            componentStates[comp.instanceId] = { isSpinning: false, rpm: 0 };
            sound.stopMotor(comp.instanceId);
          }
        }

        // --- E. SERVO MOTOR ---
        else if (comp.type === 'servo_motor') {
          const vccConn = reachableFromPos.has(`${comp.instanceId}:vcc`);
          let angle = this.getControl(`pot_${comp.instanceId}`, 90);
          // Solar tracker or Knock lock logic
          if (this.activeCircuit?.id === 49) {
            angle = (Math.sin(timeSec * 1.5) + 1) * 90;
          }
          componentStates[comp.instanceId] = {
            angle: vccConn ? Math.round(angle) : 0,
            isPowered: vccConn
          };
        }

        // --- F. 8-NEOPIXEL STRIP ---
        else if (comp.type === 'neopixel_strip') {
          const vccConn = reachableFromPos.has(`${comp.instanceId}:vcc`);
          // Animated Rainbow wave
          const offset = Math.floor((timeSec * 5) % 8);
          const rainbow = [
            '#ef4444', '#f97316', '#eab308', '#22c55e',
            '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'
          ];
          const rotated = [...rainbow.slice(offset), ...rainbow.slice(0, offset)];

          componentStates[comp.instanceId] = {
            isPowered: vccConn,
            pixels: rotated
          };
        }

        // --- G. 16x2 LCD ---
        else if (comp.type === 'lcd_16x2') {
          const vccConn = reachableFromPos.has(`${comp.instanceId}:vcc`);
          let line1 = 'RoboSTEM V1.0';
          let line2 = 'System: ACTIVE';

          if (this.activeCircuit?.id === 37) {
            const dist = this.getControl('dist', 35);
            line1 = 'Laser Tape Measure';
            line2 = `Dist: ${dist}.4 cm`;
          } else if (this.activeCircuit?.id === 50) {
            line1 = 'SMART HOME IoT';
            line2 = 'T:24C L:OK SEC:ON';
          }

          componentStates[comp.instanceId] = {
            isPowered: vccConn,
            line1: vccConn ? line1 : '',
            line2: vccConn ? line2 : ''
          };
        }

        // --- H. BBC micro:bit ---
        else if (comp.type === 'microbit') {
          const diceVal = (Math.floor(timeSec * 2) % 6) + 1;
          componentStates[comp.instanceId] = {
            isPowered: true,
            diceNumber: diceVal
          };
        }
      });
    });

    return {
      isSimulating: true,
      activeNodes,
      componentStates,
      errors,
      serialOutput
    };
  }
}

export const circuitEngine = new CircuitEngine();
