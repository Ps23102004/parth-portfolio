import { useState } from 'react';
import { Terminal, Check, Copy } from 'lucide-react';
import { PARTH_PROFILE } from '../../data/parthProfile';
import { soundEngine } from '../../hooks/useAudioHaptics';

type TerminalTab = 'whoami' | 'philosophy' | 'stack' | 'benchmarks';

export function TerminalIntro() {
  const [activeTab, setActiveTab] = useState<TerminalTab>('whoami');
  const [copied, setCopied] = useState(false);

  const commandOutputs: Record<TerminalTab, string[]> = {
    whoami: [
      `Author: ${PARTH_PROFILE.name} (${PARTH_PROFILE.email})`,
      `Studies: B.S. CS, ML & Data Science @ University of Indianapolis ('27)`,
      `Contract: LLM Evaluation & Benchmark Systems Design @ Handshake AI`,
      `Capstone: Perception Lead @ UIndy Garden FarmBot (CSCI 496)`,
      `Open to: ${PARTH_PROFILE.status}`,
    ],
    philosophy: [
      `THESIS: "${PARTH_PROFILE.thesis}"`,
      `1. Local-First: Privacy, zero latency overhead, zero cloud vendor lock-in.`,
      `2. Explicit Failure Modes: If an algorithm fails on flat textures or audio drift, log it loudly.`,
      `3. Deterministic Sandboxes: Linux cgroups, zero-copy buffers, and pass@k statistical evaluation.`,
    ],
    stack: [
      `Systems: Rust (Tokio, Rayon, Tauri), C/C++, WebGPU, WGSL, SIMD, POSIX, Linux cgroups`,
      `AI/ML: PyTorch, DINOv2, SIFT/RANSAC, ONNX Runtime, TensorRT, Ollama, HNSW`,
      `Web: TypeScript, React 19, Tailwind CSS v4, Motion, FastAPI, Python 3.12`,
      `Verification: AddressSanitizer, pytest, Vitest, GitHub Actions CI`,
    ],
    benchmarks: [
      `Cutroom: 4K 120 FPS timeline @ <8.3ms frame budget; 164MB RAM vs 680MB Electron`,
      `same: 0.00% False Accept Rate (1,000 trials); 0.89 mAP; <11.8ms HNSW lookup`,
      `llm-ladder: -71.4% inference cost; 4.8x lower latency; 98.4% judge agreement`,
      `FarmBot: 42.4 FPS INT8 TensorRT perception within 15W edge power budget`,
    ],
  };

  const copyText = () => {
    soundEngine.click(1400);
    const text = commandOutputs[activeTab].join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-[#E7E1D8] bg-[#1C1917] shadow-xl overflow-hidden font-mono text-xs text-white">
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#18181B] border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5722]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
          <span className="text-[#A8A29E] text-[11px] ml-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#FF5722]" />
            <span>parth@studio ~ working-notebook</span>
          </span>
        </div>
        <button
          onClick={copyText}
          className="flex items-center gap-1 text-[11px] text-[#A8A29E] hover:text-white transition-colors"
          aria-label="Copy terminal text"
        >
          {copied ? <Check className="w-3 h-3 text-[#10B981]" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'COPIED' : 'COPY'}</span>
        </button>
      </div>

      {/* Terminal Command Tabs */}
      <div className="flex items-center border-b border-white/10 bg-black/20 px-2 overflow-x-auto">
        {(['whoami', 'philosophy', 'stack', 'benchmarks'] as TerminalTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              soundEngine.tick(900);
            }}
            className={`px-3.5 py-2 text-[11px] transition-colors border-b-2 whitespace-nowrap ${
              activeTab === tab
                ? 'border-[#FF5722] text-[#FF5722] bg-[#FF5722]/10 font-bold'
                : 'border-transparent text-[#78716C] hover:text-[#E7E1D8]'
            }`}
          >
            $ {tab}
          </button>
        ))}
      </div>

      {/* Terminal Output Body */}
      <div className="p-5 space-y-2.5 min-h-[170px] leading-relaxed">
        <div className="text-[#A8A29E]">
          <span className="text-[#FF5722] font-semibold">parth</span>
          <span className="text-[#78716C]">@</span>
          <span className="text-[#38BDF8]">studio</span>
          <span className="text-[#78716C]">:~$ </span>
          <span className="text-white font-bold">{activeTab}</span>
        </div>
        <div className="space-y-1.5 pt-1 text-[#E2E8F0]">
          {commandOutputs[activeTab].map((line, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-[#FF5722]/70 select-none">›</span>
              <span className="leading-normal">{line}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TerminalIntro;
