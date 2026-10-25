import { useState } from 'react';
import { CutroomSimulator } from './cutroom/CutroomSimulator';
import { SameMatcherDemo } from './same/SameMatcherDemo';
import { LadderCascade } from './ladder/LadderCascade';
import { FarmBotPipeline } from './farmbot/FarmBotPipeline';
import { Film, Eye, Cpu, Sprout } from 'lucide-react';
import { soundEngine } from '../../hooks/useAudioHaptics';

type SimulatorTab = 'cutroom' | 'same' | 'ladder' | 'farmbot';

export function SimulatorsSection() {
  const [activeTab, setActiveTab] = useState<SimulatorTab>('cutroom');

  const tabs = [
    {
      id: 'cutroom' as SimulatorTab,
      label: 'Cutroom: 120 FPS Engine',
      subtext: '<8.3ms Frame Budget (Rust)',
      icon: Film,
      color: '#FF5722',
    },
    {
      id: 'same' as SimulatorTab,
      label: 'same: Optical Matcher',
      subtext: '0.00% False Accept Rate',
      icon: Eye,
      color: '#0284C7',
    },
    {
      id: 'ladder' as SimulatorTab,
      label: 'llm-ladder: Prompt Cascade',
      subtext: '-71% Cost Reduction',
      icon: Cpu,
      color: '#D97706',
    },
    {
      id: 'farmbot' as SimulatorTab,
      label: 'FarmBot: INT8 TensorRT',
      subtext: '15W Power Envelope',
      icon: Sprout,
      color: '#059669',
    },
  ];

  const handleTabClick = (tabId: SimulatorTab) => {
    setActiveTab(tabId);
    soundEngine.click(1250);
  };

  return (
    <section id="simulators" className="py-24 relative bg-[#F4EFE6] border-y border-[#E7E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Section Header */}
        <div className="space-y-3 pb-6 border-b border-[#E7E1D8]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E7E1D8] text-xs font-mono text-[#FF5722] font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-beacon-orange" />
            <span>INTERACTIVE WORKING SURFACES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1917]">
            Inside the Systems.
          </h2>
          <p className="text-sm font-mono text-[#78716C] max-w-2xl leading-relaxed">
            Touch the controls, inspect the engineering, and see how each system actually behaves in real time.
          </p>
        </div>

        {/* Simulator Switcher Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`p-5 rounded-2xl border text-left font-mono transition-all select-none ${
                  isActive
                    ? 'bg-white border-[#1C1917] shadow-[0_12px_32px_rgba(28,25,23,0.08)] -translate-y-1'
                    : 'bg-[#EDE6DA] border-[#E7E1D8] hover:bg-white/80 hover:border-[#1C1917]/20 text-[#78716C]'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="p-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]"
                    style={{ color: tab.color }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`text-xs font-bold ${isActive ? 'text-[#1C1917]' : 'text-[#78716C]'}`}>
                    {tab.label.split(':')[0]}
                  </span>
                </div>
                <span className="text-[11px] block truncate text-[#78716C]">
                  {tab.subtext}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Simulator Container Card */}
        <div className="rounded-3xl p-6 sm:p-10 bg-white border border-[#E7E1D8] shadow-[0_16px_48px_rgba(28,25,23,0.06)]">
          {activeTab === 'cutroom' && <CutroomSimulator />}
          {activeTab === 'same' && <SameMatcherDemo />}
          {activeTab === 'ladder' && <LadderCascade />}
          {activeTab === 'farmbot' && <FarmBotPipeline />}
        </div>
      </div>
    </section>
  );
}

export default SimulatorsSection;
