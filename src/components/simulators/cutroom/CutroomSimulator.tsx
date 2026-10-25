import { useState, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw, Sliders, Film, Activity } from 'lucide-react';
import { INITIAL_CUTROOM_STATE } from '../../../data/benchmarkLogs';
import { BudgetBar } from './BudgetBar';
import { MemoryComparison } from './MemoryComparison';
import { HonestLimitationCallout } from '../../common/HonestLimitationCallout';
import { soundEngine } from '../../../hooks/useAudioHaptics';

export function CutroomSimulator() {
  const [state, setState] = useState(INITIAL_CUTROOM_STATE);
  const [exposure, setExposure] = useState(0.85);
  const [contrast, setContrast] = useState(1.15);
  const [lutEnabled, setLutEnabled] = useState(true);
  const animFrameRef = useRef<number | null>(null);
  const waveformCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Playback simulation loop
  useEffect(() => {
    if (state.isPlaying) {
      const step = () => {
        setState((prev) => {
          const nextFrame = (prev.currentFrame + 1) % prev.totalFrames;
          const jitter = Math.sin(nextFrame * 0.15) * 0.22;
          return {
            ...prev,
            currentFrame: nextFrame,
            measuredFrameMs: Number((5.92 + jitter).toFixed(2)),
          };
        });
        animFrameRef.current = requestAnimationFrame(step);
      };
      animFrameRef.current = requestAnimationFrame(step);
    } else if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [state.isPlaying]);

  // Audio Waveform Visualizer Canvas
  useEffect(() => {
    const canvas = waveformCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const barCount = 48;
    const barWidth = canvas.width / barCount;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < barCount; i++) {
      const activeFactor = state.isPlaying
        ? Math.abs(Math.sin((state.currentFrame * 0.1) + i * 0.35))
        : 0.18;
      const height = activeFactor * (canvas.height * 0.8) + 4;
      const y = (canvas.height - height) / 2;

      ctx.fillStyle = i % 2 === 0 ? '#FF5722' : '#38BDF8';
      ctx.globalAlpha = state.isPlaying ? 0.9 : 0.3;
      ctx.fillRect(i * barWidth + 1.5, y, barWidth - 3, height);
    }
  }, [state.currentFrame, state.isPlaying]);

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const frame = parseInt(e.target.value, 10);
    setState((prev) => ({
      ...prev,
      currentFrame: frame,
      measuredFrameMs: Number((5.85 + (frame % 5) * 0.05).toFixed(2)),
    }));
    soundEngine.tick(600 + (frame % 30) * 15, 0.01);
  };

  const togglePlay = () => {
    const nextPlaying = !state.isPlaying;
    setState((prev) => ({ ...prev, isPlaying: nextPlaying }));
    soundEngine.click(nextPlaying ? 1200 : 800);
  };

  const resetPlayhead = () => {
    setState((prev) => ({ ...prev, currentFrame: 0, isPlaying: false }));
    soundEngine.click(600);
  };

  const formatTimecode = (frame: number) => {
    const fps = 120;
    const totalSec = Math.floor(frame / fps);
    const ff = String(frame % fps).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');
    const mm = String(Math.floor(totalSec / 60) % 60).padStart(2, '0');
    return `00:${mm}:${ss}:${ff}`;
  };

  return (
    <div className="space-y-8 font-mono">
      {/* Simulator Subheader */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E7E1D8]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-serif font-bold text-[#1C1917]">
              Cutroom 4K/120 Engine Telemetry
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FFF1EC] text-[#FF5722] border border-[#FF5722]/30">
              RUST + TAURI + SIMD
            </span>
          </div>
          <p className="text-xs text-[#78716C] mt-1 font-sans">
            Directly manipulate the 120 FPS timeline playhead to audit frame delivery within &lt;8.33ms.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={togglePlay}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-md ${
              state.isPlaying
                ? 'bg-[#1C1917] text-white hover:bg-black'
                : 'bg-[#FF5722] text-white hover:bg-[#F4511E] shadow-[0_4px_16px_rgba(255,87,34,0.3)] hover:scale-105'
            }`}
          >
            {state.isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{state.isPlaying ? 'PAUSE ENGINE' : 'PLAY 120 FPS STREAM'}</span>
          </button>
          <button
            onClick={resetPlayhead}
            className="p-2.5 rounded-full bg-[#FAF8F5] border border-[#E7E1D8] text-[#78716C] hover:text-[#1C1917] hover:border-[#1C1917]/30 transition-colors"
            aria-label="Reset timeline"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas & Tactile Studio Console Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Tactile Hardware Console Image */}
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E7E1D8] shadow-md bg-[#FAF8F5] relative group">
          <img
            src="/02-cutroom-tactile-console.png"
            alt="Cutroom physical video editing console"
            className="w-full h-full object-cover filter brightness-[1.01]"
          />
          <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-white/90 backdrop-blur-md border border-[#E7E1D8] text-xs flex items-center justify-between shadow-sm">
            <span className="text-[#1C1917] font-bold text-[11px]">ROTARY JOG WHEEL</span>
            <span className="text-[#FF5722] font-semibold text-[11px]">8.33ms HARD BUDGET</span>
          </div>
        </div>

        {/* Right: Digital 4K Render Buffer Simulation */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#E7E1D8] bg-[#18181B] p-5 text-white overflow-hidden shadow-lg space-y-3">
            <div className="flex items-center justify-between text-xs text-[#A8A29E] border-b border-white/10 pb-2">
              <span className="flex items-center gap-1.5 text-[#38BDF8] font-bold">
                <Film className="w-3.5 h-3.5" />
                <span>3840x2160 UHD (10-bit S-Log3)</span>
              </span>
              <span className="text-[#FF5722] font-bold font-mono">TC: {formatTimecode(state.currentFrame)}</span>
            </div>

            {/* Video preview with dynamic LUT filter */}
            <div
              style={{
                filter: lutEnabled
                  ? `contrast(${contrast}) brightness(${exposure}) saturate(1.15)`
                  : 'none',
              }}
              className="h-36 sm:h-44 w-full rounded-xl bg-gradient-to-br from-[#27272A] via-[#18181B] to-[#09090B] flex flex-col items-center justify-center relative overflow-hidden transition-all duration-75 border border-white/5"
            >
              <span className="text-3xl sm:text-4xl font-extrabold text-white/20 tracking-widest select-none block">
                4K @ 120 FPS
              </span>
              <span className="text-xs text-[#38BDF8] bg-[#38BDF8]/15 px-3 py-0.5 rounded-full border border-[#38BDF8]/30 mt-2">
                Lock-Free Tokio Ring Buffer: {state.ringBufferOccupancy}% Occupied
              </span>
            </div>

            {/* Waveform track */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] text-[#A8A29E]">
                <span className="flex items-center gap-1 text-[#FF5722]">
                  <Activity className="w-3 h-3" /> AUDIO STREAM LEVEL
                </span>
                <span>48.0 kHz 24-bit PCM</span>
              </div>
              <canvas
                ref={waveformCanvasRef}
                width={500}
                height={28}
                className="w-full h-7 rounded bg-black/40 border border-white/5"
              />
            </div>

            {/* Playhead Scrubber */}
            <div className="pt-2">
              <div className="flex justify-between text-[11px] text-[#A8A29E] mb-1">
                <span>00:00:00:00</span>
                <span className="text-[#FF5722] font-bold">DRAG JOG PLAYHEAD</span>
                <span>00:00:10:00</span>
              </div>
              <input
                type="range"
                min={0}
                max={state.totalFrames}
                value={state.currentFrame}
                onChange={handleScrub}
                className="w-full accent-[#FF5722] cursor-ew-resize h-2.5 bg-white/20 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Frame Budget Allocation Bar */}
      <BudgetBar
        slices={state.slices}
        targetBudgetMs={state.targetBudgetMs}
        measuredTotalMs={state.measuredFrameMs}
      />

      {/* Memory Comparison & Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
        <MemoryComparison
          rustSimdMb={state.simdMemoryMb}
          electronMb={state.electronMemoryMb}
        />

        <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px] font-bold text-[#1C1917]">
              <Sliders className="w-3.5 h-3.5 text-[#FF5722]" />
              <span>SIMD Color Grading (Rayon)</span>
            </span>
            <button
              onClick={() => {
                setLutEnabled(!lutEnabled);
                soundEngine.click(1000);
              }}
              className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                lutEnabled
                  ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                  : 'bg-white text-[#78716C] border-[#E7E1D8]'
              }`}
            >
              {lutEnabled ? 'S-LOG3 LUT: ON' : 'RAW LOG'}
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[11px] mb-1 text-[#78716C]">
                <span>Exposure:</span>
                <span className="text-[#1C1917] font-bold">{(exposure - 1).toFixed(2)} EV</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={1.5}
                step={0.05}
                value={exposure}
                onChange={(e) => {
                  setExposure(parseFloat(e.target.value));
                  soundEngine.tick(700, 0.01);
                }}
                className="w-full accent-[#FF5722] h-2 bg-[#E7E1D8] rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1 text-[#78716C]">
                <span>Contrast:</span>
                <span className="text-[#1C1917] font-bold">{contrast.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.8}
                max={1.8}
                step={0.05}
                value={contrast}
                onChange={(e) => {
                  setContrast(parseFloat(e.target.value));
                  soundEngine.tick(850, 0.01);
                }}
                className="w-full accent-[#FF5722] h-2 bg-[#E7E1D8] rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      <HonestLimitationCallout
        edgeCase="Mixed sample-rate audio clips (e.g. 44.1kHz track on 48kHz timeline) or corrupt video PTS timestamps."
        impact="Audio resampler incurs occasional 2.4ms buffer refill stalls if audio clock drifts from video display refresh."
        mitigationOrStatus="Timelines reject mismatched sample rates at import time rather than interpolating on the fly."
      />
    </div>
  );
}

export default CutroomSimulator;
