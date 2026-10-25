import { Project } from '../types/portfolio';

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    id: 'cutroom',
    title: 'Cutroom',
    tagline: 'Native Low-Latency Desktop Video Engine in Rust & Tauri',
    category: 'Systems & Graphics',
    description:
      'Engineered a native desktop video editor in Rust with zero-copy ring buffers and local AI processing, sustaining smooth 4K 120 FPS timeline playback within a strict <8.3ms frame budget. Slashed memory usage from 680MB (Electron baseline) to 164MB using SIMD intrinsics and verified with AddressSanitizer across 324 CI tests.',
    technologies: ['Rust', 'Tauri', 'React', 'Tokio', 'Rayon', 'SIMD', 'AddressSanitizer'],
    githubUrl: 'https://github.com/Ps23102004/Cutroom',
    featured: true,
    metrics: [
      { label: 'Timeline Target', value: '<8.3ms', description: 'Maintains 120 FPS frame budget at 4K resolution', status: 'optimal' },
      { label: 'Memory Footprint', value: '164 MB', delta: '-75.8% vs Electron 680MB baseline', description: 'Verified via AddressSanitizer', status: 'pass' },
      { label: 'CI Test Coverage', value: '324 Tests', description: 'Zero memory leaks under stress', status: 'pass' },
      { label: 'IPC Jitter', value: '0.00ms', description: 'Lock-free ring buffer eliminates UI thread stalls', status: 'pass' },
    ],
    architectureDetails: [
      'Lock-free Tokio/Rayon frame pipeline with zero-copy ring buffers preventing UI thread jitter',
      'SIMD-accelerated pixel format conversions and color grading engine',
      'Native installers for macOS, Linux, and Windows with local AI model execution',
    ],
    whereItFails: {
      edgeCase: 'Mixed sample-rate audio clips or corrupt video PTS timestamps',
      impact: 'Audio resampler incurs occasional 2.4ms buffer refill stalls if audio clock drifts from video display refresh',
      mitigationOrStatus: 'Timelines reject mismatched sample rates at import time rather than interpolating on the fly',
    },
  },
  {
    id: 'same',
    title: 'same',
    tagline: 'Sub-Second Zero-False-Accept Local Visual Instance Retrieval',
    category: 'Local AI',
    description:
      'Architected a two-stage local visual retrieval system combining global DINOv2 embeddings with geometric SIFT/RANSAC homography estimation. Achieved a verified 0.00% false accept rate across 1,000 adversarial look-alike trials with 0.89 mAP and <12ms HNSW query latency. Quantized extractors to FP16 with ONNX Runtime, cutting VRAM to 1.1GB and boosting throughput to 28.6 images/sec.',
    technologies: ['Python', 'PyTorch', 'DINOv2', 'SIFT / RANSAC', 'ONNX Runtime', 'HNSW', 'FastAPI'],
    githubUrl: 'https://github.com/Ps23102004/same',
    featured: true,
    metrics: [
      { label: 'Adversarial FAR', value: '0.00%', description: 'Zero false accepts in 1,000 look-alike trials', status: 'optimal' },
      { label: 'Mean Average Precision', value: '0.89 mAP', description: 'Instance retrieval benchmark accuracy', status: 'pass' },
      { label: 'Index Query Latency', value: '<11.8ms', description: 'HNSW vector lookup on local CPU/GPU', status: 'pass' },
      { label: 'Inference Throughput', value: '28.6 img/s', description: 'ONNX Runtime FP16 at 1.1GB VRAM footprint', status: 'pass' },
    ],
    architectureDetails: [
      'Stage 1: 35-region pyramid global image embedding via DINOv2 indexed in HNSW',
      'Stage 2: Strict geometric homography verification via SIFT keypoint matching & cv2.estimateAffinePartial2D RANSAC',
      'Dual-gate threshold: accepts only when inliers >= 30 OR (inliers >= 6 AND inlier_ratio >= 0.45)',
    ],
    whereItFails: {
      edgeCase: 'Completely textureless flat-color objects (e.g. solid white mugs with no surface features)',
      impact: 'SIFT yields fewer than 6 keypoints, causing recall drop to 41.1% despite high semantic DINOv2 cosine similarity',
      mitigationOrStatus: 'System explicitly returns "Insufficient keypoints for geometric proof" rather than hallucinating matches',
    },
  },
  {
    id: 'llm-ladder',
    title: 'llm-ladder',
    tagline: 'Cost & Latency Optimized Adaptive LLM Routing Engine',
    category: 'Evaluation & Infra',
    description:
      'Developed an adaptive router cascading prompts from local models (Llama-3/Qwen-2.5 via Ollama) to larger cloud endpoints based on self-consistency agreement gates. Reduced inference costs by 71% and latency by 4.8x across 10,000 queries while preserving 98.4% judge output agreement. Implemented real-time cost accounting telemetry validated across 189 unit tests with 94% branch coverage.',
    technologies: ['Python', 'FastAPI', 'Ollama', 'Llama-3', 'Qwen-2.5', 'pytest', 'JSONL Telemetry'],
    githubUrl: 'https://github.com/Ps23102004/llm-ladder',
    featured: true,
    metrics: [
      { label: 'Inference Cost Cut', value: '-71.4%', description: 'Cost reduction across 10,000 queries', status: 'optimal' },
      { label: 'Latency Speedup', value: '4.8x', description: 'Average response time reduction', status: 'pass' },
      { label: 'Judge Agreement', value: '98.4%', description: 'Output parity against unrouted frontier models', status: 'pass' },
      { label: 'Unit Test Coverage', value: '94% Branch', description: '189 resilience tests with mocked timeouts', status: 'pass' },
    ],
    architectureDetails: [
      'Tier 1 (Local 4B/8B): Fast sample generation with N=3 majority vote self-consistency',
      'Tier 2 (Local 27B/35B): Escalation target for medium-entropy prompt divergence',
      'Tier 3 (Cloud API): Final fallback for edge-case logical disagreements or long-horizon context',
    ],
    whereItFails: {
      edgeCase: 'Chain-of-thought mathematical reasoning where step order differs but final integer answers match',
      impact: 'Exact string comparison gates can falsely flag agreement failure, triggering unnecessary cloud escalation',
      mitigationOrStatus: 'AST-based and regex-normalized answer extractors normalize final tokens before agreement comparison',
    },
  },
  {
    id: 'farmbot',
    title: 'UIndy Garden FarmBot Perception Engine',
    tagline: 'Edge Perception Pipeline on INT8 TensorRT for CSCI 496 Capstone',
    category: 'Local AI',
    description:
      'Perception Lead and Software Systems Engineer on the R.B. Annis School of Engineering DesignSpine capstone. Engineered an edge vision pipeline for autonomous plant and weed localization under variable field lighting and partial occlusion. Quantized perception models to INT8 via TensorRT, sustaining 42.4 FPS within a strict 15W edge compute budget.',
    technologies: ['PyTorch', 'TensorRT', 'INT8 Quantization', 'Jetson', 'Edge Vision', 'OpenCV'],
    featured: true,
    metrics: [
      { label: 'Edge Inference Rate', value: '42.4 FPS', description: 'Sustained throughput on low-power edge gantry', status: 'optimal' },
      { label: 'Power Envelope', value: '<15 Watts', description: '12.8W measured draw on Jetson edge module', status: 'pass' },
      { label: 'Baseline vs INT8', value: '5.2x Faster', description: '8.2 FPS (FP32) to 42.4 FPS (INT8 TensorRT)', status: 'pass' },
      { label: 'Thermal Headroom', value: '+14°C Margin', description: 'Eliminates field thermal throttling under direct sun', status: 'pass' },
    ],
    architectureDetails: [
      'Calibrated INT8 post-training quantization on representative agricultural crop datasets',
      'Multidisciplinary stage-gate reviews and safety interlocks for autonomous physical gantry movement',
    ],
    whereItFails: {
      edgeCase: 'High solar glare with direct lens flare at sunrise/sunset angles',
      impact: 'Segmentation confidence drops by 18% when plant leaves become washed out in direct reflection',
      mitigationOrStatus: 'Choreographed gantry shadow hood and exposure compensation gate before trigger',
    },
  },
  {
    id: 'agent-office',
    title: 'agent-office (Fork)',
    tagline: '3D Spatial Workspace for Autonomous Coding Agents',
    category: 'Systems & Graphics',
    description:
      'Enhanced 3D agent simulation environment with low-power graphics mode reducing idle draw calls from 2,390 to 750. Implemented city procedural generation, vehicle driving physics, and competitive arena bots. Backed by 625 unit and rendering tests.',
    technologies: ['Three.js', 'WebGPU', 'TypeScript', 'Physics Engine', 'Vitest'],
    githubUrl: 'https://github.com/Ps23102004/agent-office',
    featured: false,
    metrics: [
      { label: 'Draw Call Cut', value: '-68.6%', description: 'Reduced idle draw calls from 2,390 to 750', status: 'pass' },
      { label: 'Test Suite', value: '625 Tests', description: 'CI physics verification across worktree branches', status: 'pass' },
    ],
    architectureDetails: ['Instanced mesh rendering and dynamic LOD for background city blocks'],
    whereItFails: {
      edgeCase: 'Mobile browsers with strict WebGL context limits',
      impact: 'Context loss on background tab switch',
      mitigationOrStatus: 'Auto-recovering WebGL context loss listener and low-power fallback',
    },
  },
  {
    id: 'visaradar',
    title: 'VisaRadar',
    tagline: 'Department of Labor LCA Filing Auditor & Visa Sponsor Matcher',
    category: 'Evaluation & Infra',
    description:
      'Direct audit tool checking whether employers sponsor H-1B and PERM visas using real U.S. Department of Labor disclosure filings. Implements fuzzy employer reconciliation and wage level benchmarking.',
    technologies: ['Python', 'SQL', 'FastAPI', 'Data Pipeline', 'Docker'],
    githubUrl: 'https://github.com/Ps23102004/VisaRadar',
    featured: false,
    metrics: [
      { label: 'Data Source', value: '100% Real DOL', description: 'Authentic disclosure records, zero scraping approximations', status: 'pass' },
      { label: 'Query Tests', value: '50 CI Tests', description: 'Deterministic matching verification', status: 'pass' },
    ],
    architectureDetails: ['PostgreSQL full-text index with trigram similarity for corporate subsidiary matching'],
    whereItFails: {
      edgeCase: 'Holding company name changes within the same fiscal filing quarter',
      impact: 'May misclassify filings if employer FEIN changed mid-year',
      mitigationOrStatus: 'Secondary lookup checks registered address and FEIN history',
    },
  },
  {
    id: 'homeground',
    title: 'homeground',
    tagline: 'Playable 3D Street Level Reconstruction from OpenStreetMap',
    category: 'Systems & Graphics',
    description:
      'Type any street address and ride a simulated longboard down your road. Rebuilds OpenStreetMap road geometry and USGS terrain elevation into an instanced 3D level in WebGPU and Three.js sustaining 120 FPS across 6,500+ buildings.',
    technologies: ['Three.js', 'WebGPU', 'OpenStreetMap', 'USGS Elevation', 'TypeScript'],
    githubUrl: 'https://github.com/Ps23102004/homeground',
    featured: false,
    metrics: [
      { label: 'Rendering Rate', value: '120 FPS', description: 'Sustained across 6,529 building meshes', status: 'optimal' },
      { label: 'Geometry Pipeline', value: 'Sub-2s', description: 'Fast OSM XML parsing to extruded polygon buffers', status: 'pass' },
    ],
    architectureDetails: ['Zero-runtime procedural road triangulation and raycasted wheel suspension physics'],
    whereItFails: {
      edgeCase: 'Rural regions with missing OSM building height tags',
      impact: 'Buildings default to uniform single-story height estimates',
      mitigationOrStatus: 'Heuristic regional zoning estimator provides fallback proportions',
    },
  },
];
