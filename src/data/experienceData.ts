import { ExperienceItem, SkillCategory } from '../types/portfolio';

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'handshake-ai',
    role: 'LLM Evaluation & Benchmark Systems Design (Contract)',
    organization: 'Handshake AI',
    period: 'Mar 2026 — Present',
    location: 'Remote',
    highlights: [
      'Architected automated grading harnesses for 4,500+ complex programming tasks, measuring pass@1 and pass@5 frontier model performance.',
      'Engineered sandboxed execution workers using Linux cgroups and memory limits, enforcing deterministic runs and strict 500ms timeout boundaries.',
      'Curated 12,000+ pairwise DPO preference pairs with verified inter-annotator reliability (Cohen\'s Kappa: 0.84).',
      'Built custom AST validation suites to detect syntax gaming, preventing benchmark leakage and false-positive oracle contamination.',
    ],
    skills: ['Linux cgroups', 'Python', 'Docker', 'pass@k Benchmarking', 'DPO Preference Pairs', 'AST Parsing'],
    verifiableMetrics: [
      { label: 'Evaluation Harnesses', value: '4,500+ Tasks' },
      { label: 'Sandbox Timeout Limit', value: '500ms Max' },
      { label: 'Pairwise DPO Pairs', value: '12,000+' },
      { label: 'Inter-Annotator Reliability', value: '0.84 Kappa' },
    ],
  },
  {
    id: 'farmbot-lead',
    role: 'Perception Lead & Software Systems Engineer',
    organization: 'UIndy Garden FarmBot — DesignSpine Capstone (CSCI 496)',
    period: 'Sep 2026 — Present',
    location: 'Indianapolis, IN',
    highlights: [
      'Engineered offline edge computer vision pipeline for autonomous plant and weed localization under variable field lighting and partial occlusion.',
      'Quantized PyTorch segmentation models to INT8 via TensorRT, sustaining 42.4 FPS within a strict 15W edge compute budget.',
      'Executed multidisciplinary stage-gate reviews, safety specifications, and client acceptance tests for farm operators.',
    ],
    skills: ['PyTorch', 'TensorRT', 'INT8 Quantization', 'Jetson', 'Edge Vision', 'OpenCV'],
    verifiableMetrics: [
      { label: 'Inference Throughput', value: '42.4 FPS' },
      { label: 'Edge Power Budget', value: '12.8W / 15W' },
      { label: 'Speedup vs FP32', value: '5.2x Faster' },
    ],
  },
  {
    id: 'uindy-helpdesk',
    role: 'Computer Help Desk Specialist',
    organization: 'UIndy Tennis Center',
    period: 'Dec 2025 — Apr 2026',
    location: 'Indianapolis, IN',
    highlights: [
      'Maintained 99.5% system uptime across 25+ campus workstations, resolving 150+ hardware, network, and account tickets.',
      'Standardized digital operational workflows and authored step-by-step IT troubleshooting guides for operational staff.',
    ],
    skills: ['Network Troubleshooting', 'Workstation Management', 'POSIX Administration', 'System Uptime'],
    verifiableMetrics: [
      { label: 'Campus Uptime', value: '99.5%' },
      { label: 'Workstations Managed', value: '25+' },
      { label: 'Tickets Resolved', value: '150+' },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Systems & Low-Level Graphics',
    badge: 'Hardware & OS',
    description: 'Direct memory management, lock-free concurrency, zero-copy buffers, and hardware pipelines.',
    skills: [
      { name: 'Rust', depth: 'Production', details: 'Tokio, Rayon, Tauri, lock-free ring buffers, SIMD intrinsics' },
      { name: 'C / C++', depth: 'Core Competency', details: 'POSIX IPC, memory profiling, deterministic algorithms, memory models' },
      { name: 'WebGPU / Three.js', depth: 'Production', details: 'WGSL/GLSL shaders, instanced rendering, 120 FPS geometry pipelines' },
      { name: 'Linux Systems & cgroups', depth: 'Production', details: 'Resource isolation, deterministic sandboxing, cgroups v2 memory limits' },
      { name: 'AddressSanitizer / Profiling', depth: 'Core Competency', details: 'Leak detection, memory corruption checks, Valgrind, cache optimization' },
    ],
  },
  {
    title: 'AI, Vision & Inference Engineering',
    badge: 'Models & Runtimes',
    description: 'Local-first model inference, quantization, geometric verification, and benchmark suites.',
    skills: [
      { name: 'PyTorch & ONNX Runtime', depth: 'Production', details: 'DINOv2 embeddings, FP16 quantization, cross-platform export' },
      { name: 'TensorRT & Edge Quantization', depth: 'Production', details: 'INT8 post-training calibration, Jetson low-power deployment' },
      { name: 'Computer Vision & SIFT/RANSAC', depth: 'Production', details: 'Geometric homography, inlier filtering, affine transformation estimators' },
      { name: 'LLM Evaluation & Benchmarking', depth: 'Production', details: 'pass@k test design, DPO preference pairs, AST syntax game detection' },
      { name: 'Local Model Inference (Ollama / MLX)', depth: 'Production', details: 'Multi-tier model routing, self-consistency majority voting' },
    ],
  },
  {
    title: 'Languages, Web & Infrastructure',
    badge: 'Full Stack & CI',
    description: 'Type-safe interfaces, high-concurrency backends, and zero-defect CI pipelines.',
    skills: [
      { name: 'TypeScript & React 19', depth: 'Production', details: 'Strict typing, state machines, Web Workers, reactive canvas' },
      { name: 'Python & FastAPI', depth: 'Production', details: 'Async HTTP services, HNSW vector search, NumPy, pytest' },
      { name: 'Tailwind CSS v4 & Motion', depth: 'Production', details: 'Physics-based spring animation tokens, accessible design floors' },
      { name: 'Git & GitHub Actions CI', depth: 'Production', details: 'Automated test matrices, AddressSanitizer workflows, Docker' },
    ],
  },
];
