import { useState } from 'react';
import { PARTH_PROFILE } from '../../data/parthProfile';
import { TelemetryHUD } from './TelemetryHUD';
import { TerminalIntro } from './TerminalIntro';
import { InteractiveHeroArtifact } from './InteractiveHeroArtifact';
import { MagneticButton } from '../common/MagneticButton';
import { ArrowRight, Cpu, ShieldAlert, Box, Terminal, Sparkles } from 'lucide-react';
import { soundEngine } from '../../hooks/useAudioHaptics';

export function HeroSection() {
  const [activeMediaTab, setActiveMediaTab] = useState<'3d' | 'terminal'>('3d');

  const switchTab = (tab: '3d' | 'terminal') => {
    setActiveMediaTab(tab);
    soundEngine.click(1300);
  };

  return (
    <section className="relative pt-36 pb-24 overflow-hidden bg-warm-grid">
      {/* Warm Ambient Sunbeams & Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-[#FF5722]/6 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[400px] bg-[#38BDF8]/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-beacon-orange" />
                <span>{PARTH_PROFILE.status}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]">
                <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>LOCAL-FIRST AI & SYSTEMS</span>
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-[#1C1917] leading-[1.05]">
                I build systems <br />
                <span className="font-editorial-serif text-[#FF5722] underline decoration-[#FF5722]/30 underline-offset-8">
                  you can feel.
                </span>
              </h1>
              <p className="text-base sm:text-lg font-mono text-[#57534E] font-medium pt-1">
                Parth Singh · Computer Science (ML & Data Science focus) @ Univ. of Indianapolis
              </p>
            </div>

            {/* Core Thesis Card */}
            <div className="p-6 rounded-2xl bg-white border border-[#E7E1D8] shadow-[0_4px_24px_rgba(28,25,23,0.05)] relative overflow-hidden group space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#78716C] block font-bold">
                  Working Philosophy
                </span>
                <span className="text-[10px] font-mono text-[#FF5722] bg-[#FFF1EC] px-2 py-0.5 rounded font-bold">
                  UNFILTERED
                </span>
              </div>
              <p className="text-lg sm:text-xl font-serif text-[#1C1917] font-semibold leading-relaxed">
                "{PARTH_PROFILE.thesis}"
              </p>
              <p className="text-xs text-[#78716C] font-mono pt-1 leading-normal">
                No corporate hand-waving or vanity screenshots. Every project comes with live controls, performance budgets, and explicit failure logs.
              </p>
            </div>

            {/* Direct Jump CTA Magnetic Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <MagneticButton
                variant="orange"
                asLink
                href="#projects"
                className="!px-6 !py-3 !text-xs !shadow-lg"
              >
                <span>EXPLORE WORK</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </MagneticButton>

              <MagneticButton
                variant="frost"
                asLink
                href="#simulators"
                className="!px-5 !py-3 !text-xs"
              >
                <Cpu className="w-4 h-4 mr-1 text-[#0284C7]" />
                <span>TRY ALGORITHMS LIVE</span>
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                asLink
                href="#failures"
                className="!px-5 !py-3 !text-xs"
              >
                <ShieldAlert className="w-4 h-4 mr-1 text-[#FF5722]" />
                <span>WHAT BROKE IN PROD</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Hero Column: Interactive Media Stage with 3D / Terminal Tabs */}
          <div className="lg:col-span-5 space-y-4">
            {/* Stage Selector Tabs */}
            <div className="flex items-center justify-between p-1.5 rounded-2xl bg-white border border-[#E7E1D8] font-mono text-xs shadow-sm">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => switchTab('3d')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl transition-all ${
                    activeMediaTab === '3d'
                      ? 'bg-[#1C1917] text-white shadow-sm font-bold'
                      : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>TACTILE 3D STAGE</span>
                </button>
                <button
                  onClick={() => switchTab('terminal')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl transition-all ${
                    activeMediaTab === 'terminal'
                      ? 'bg-[#1C1917] text-white shadow-sm font-bold'
                      : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>NOTEBOOK CONSOLE</span>
                </button>
              </div>

              <span className="text-[10px] text-[#A8A29E] hidden sm:inline mr-2">INTERACTIVE</span>
            </div>

            {/* Displayed View */}
            <div className="transition-all duration-300">
              {activeMediaTab === '3d' ? (
                <InteractiveHeroArtifact />
              ) : (
                <TerminalIntro />
              )}
            </div>
          </div>

        </div>

        {/* Bottom Hero Ribbon: Telemetry HUD */}
        <div>
          <TelemetryHUD />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
