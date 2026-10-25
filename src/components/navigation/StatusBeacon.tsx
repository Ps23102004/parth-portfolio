export function StatusBeacon() {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-beacon-orange" />
        <span className="hidden sm:inline">LOCAL MLX / OLLAMA:</span> READY
      </span>
      <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[#78716C]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722]" />
        <span>120 FPS TARGET</span>
      </div>
    </div>
  );
}

export default StatusBeacon;
