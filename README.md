# Parth Singh — Portfolio ("Introducing Myself by My Work")

Production-grade engineering console and personal portfolio website built with Vite 8, React 19, TypeScript, Tailwind CSS v4, and systematic motion design tokens.

## Engineering Philosophy
> **"I build local-first AI tools and report where each one fails."**

## Flagship Interactive Simulators
1. **Cutroom**: 4K 120 FPS timeline scrubber testing frame rendering against the strict `<8.33ms` frame budget (Tokio audio ring buffer, Rayon SIMD color engine, Tauri IPC), plus RSS memory comparison (164MB Rust vs 680MB Electron).
2. **same**: Sub-second local visual instance retrieval simulator with DINOv2 candidates and SIFT/RANSAC geometric homography line consensus, proving 0.00% False Accept Rate across 1,000 adversarial look-alike trials.
3. **llm-ladder**: Adaptive prompt routing simulator cascading queries from local 4B/32B models to cloud endpoints based on self-consistency majority voting, showing real-time cost savings (-71%) and latency speedup (4.8x).
4. **FarmBot (CSCI 496)**: UIndy DesignSpine capstone edge vision comparison showing PyTorch FP32 baseline (8.2 FPS) vs INT8 TensorRT (42.4 FPS at 12.8W power draw).

## Design System & Motion Floor
- Palette: Obsidian Canvas (`#0A0B0E`), Electric Cyan (`#00F0FF`), Phosphor Emerald (`#10B981`), Telemetry Amber (`#F59E0B`).
- Motion Tokens: `--sc-duration-*`, `--sc-ease-spring`, and global `@media (prefers-reduced-motion: reduce)` accessibility override.
- Typography: Geist, SF Pro Display, JetBrains Mono tabular numerals.
- Zero generic neon purple/cyan AI gradients, zero fake stat counters, zero em-dashes.

## Development & Build Commands
```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Compile production bundle
npm run build

# Preview production build
npm run preview
```
