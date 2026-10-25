import { useState } from 'react';
import { FARMBOT_PRECISION_MODES } from '../../../data/benchmarkLogs';
import { HonestLimitationCallout } from '../../common/HonestLimitationCallout';
import { Gauge, Zap, Flame, Cpu, Sprout } from 'lucide-react';
import { soundEngine } from '../../../hooks/useAudioHaptics';

export function FarmBotPipeline() {
  const [selectedModeId, setSelectedModeId] = useState<'fp32' | 'fp16' | 'int8'>('int8');
  const currentMode = FARMBOT_PRECISION_MODES.find((m) => m.id === selectedModeId) || FARMBOT_PRECISION_MODES[2];

  const handleSelect = (id: 'fp32' | 'fp16' | 'int8') => {
    setSelectedModeId(id);
    soundEngine.click(id === 'int8' ? 1400 : 900);
  };

  return (
    <div className="space-y-8 font-mono">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E7E1D8]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-serif font-bold text-[#1C1917]">
              FarmBot: INT8 TensorRT Edge Vision
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
              42.4 FPS @ 12.8W ENVELOPE
            </span>
          </div>
          <p className="text-xs text-[#78716C] mt-1 font-sans">
            Senior DesignSpine Capstone (CSCI 496) · Autonomous edge plant & weed vision localization.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs bg-[#FFF1EC] text-[#FF5722] border border-[#FF5722]/30 font-semibold">
            5.2x SPEEDUP vs FP32
          </span>
          <span className="px-3 py-1 rounded-full text-xs bg-[#FAF8F5] text-[#1C1917] border border-[#E7E1D8]">
            POWER: &lt;15W JETSON
          </span>
        </div>
      </div>

      {/* Main Grid: Greenhouse Photo + Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Photographic Greenhouse Botanical Gantry Photo */}
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E7E1D8] shadow-md bg-[#FAF8F5] relative group">
          <img
            src="/04-farmbot-botanical-tech.png"
            alt="UIndy Garden FarmBot Edge Vision Gantry"
            className="w-full h-full object-cover filter brightness-[1.01]"
          />
          <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-[#E7E1D8] text-xs flex items-center justify-between shadow-sm">
            <span className="text-[#059669] font-bold text-[11px] flex items-center gap-1.5">
              <Sprout className="w-3.5 h-3.5" />
              <span>OFFLINE PERCEPTION</span>
            </span>
            <span className="text-[#1C1917] font-semibold text-[11px]">42.4 FPS SUSTAINED</span>
          </div>
        </div>

        {/* Right: Mode Selector and Interactive Gauge Grid */}
        <div className="lg:col-span-7 space-y-4">
          {/* Mode Switcher */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {FARMBOT_PRECISION_MODES.map((mode) => {
              const isSelected = mode.id === selectedModeId;
              return (
                <button
                  key={mode.id}
                  onClick={() => handleSelect(mode.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-white border-[#1C1917] shadow-md font-bold'
                      : 'bg-[#FAF8F5] border-[#E7E1D8] text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#1C1917]">{mode.label.split(' ')[0]}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      mode.thermalThrottling ? 'bg-[#FEF2F2] text-[#DC2626]' : 'bg-[#ECFDF5] text-[#059669]'
                    }`}>
                      {mode.thermalThrottling ? 'THROTTLED' : 'THERMAL OK'}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#78716C]">
                    <span>{mode.fps} FPS · {mode.powerDrawWatts}W</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Metric Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] uppercase block flex items-center gap-1">
                <Gauge className="w-3 h-3 text-[#FF5722]" /> FPS
              </span>
              <span className="text-xl font-bold text-[#1C1917] tabular-nums mt-0.5 block">
                {currentMode.fps}
              </span>
              <span className="text-[10px] text-[#78716C]">{currentMode.latencyMs}ms / frame</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] uppercase block flex items-center gap-1">
                <Zap className="w-3 h-3 text-[#D97706]" /> Power
              </span>
              <span className={`text-xl font-bold tabular-nums mt-0.5 block ${
                currentMode.powerDrawWatts <= 15 ? 'text-[#059669]' : 'text-[#DC2626]'
              }`}>
                {currentMode.powerDrawWatts}W
              </span>
              <span className="text-[10px] text-[#78716C]">&lt;15W Target</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] uppercase block flex items-center gap-1">
                <Cpu className="w-3 h-3 text-[#0284C7]" /> VRAM
              </span>
              <span className="text-xl font-bold text-[#1C1917] tabular-nums mt-0.5 block">
                {currentMode.vramMb}MB
              </span>
              <span className="text-[10px] text-[#059669]">Quantized</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] uppercase block flex items-center gap-1">
                <Flame className="w-3 h-3 text-[#DC2626]" /> Thermals
              </span>
              <span className={`text-xl font-bold mt-0.5 block ${
                currentMode.thermalThrottling ? 'text-[#DC2626]' : 'text-[#059669]'
              }`}>
                {currentMode.thermalThrottling ? '>75°C' : '+14°C Margin'}
              </span>
              <span className="text-[10px] text-[#78716C]">Direct Sun</span>
            </div>
          </div>

          {/* 15W Power Bar */}
          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
            <div className="flex justify-between text-xs text-[#78716C]">
              <span>15W Edge Power Consumption:</span>
              <strong className="text-[#1C1917]">{((currentMode.powerDrawWatts / 15) * 100).toFixed(0)}%</strong>
            </div>
            <div className="h-3 w-full rounded-full bg-[#E7E1D8] overflow-hidden">
              <div
                style={{ width: `${Math.min(100, (currentMode.powerDrawWatts / 15) * 100)}%` }}
                className={`h-full transition-all duration-300 rounded-full ${
                  currentMode.powerDrawWatts <= 15 ? 'bg-[#059669]' : 'bg-[#DC2626]'
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      <HonestLimitationCallout
        edgeCase="High solar glare with direct lens flare at sunrise/sunset angles."
        impact="Segmentation confidence drops by 18% when plant leaves become washed out in direct reflection."
        mitigationOrStatus="Choreographed gantry shadow hood and exposure compensation gate before trigger."
      />
    </div>
  );
}

export default FarmBotPipeline;
