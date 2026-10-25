import { CutroomState, SameTestCase, LadderPromptCase, FarmBotPrecisionMode } from '../types/simulators';

export const INITIAL_CUTROOM_STATE: CutroomState = {
  currentFrame: 342,
  totalFrames: 1200,
  isPlaying: false,
  resolution: '3840 x 2160 (4K UHD)',
  fps: 120,
  targetBudgetMs: 8.33,
  measuredFrameMs: 5.92,
  ringBufferOccupancy: 38,
  simdMemoryMb: 164,
  electronMemoryMb: 680,
  slices: [
    { name: 'Audio Ring Buffer (Tokio)', durationMs: 0.72, budgetMaxMs: 1.5, color: '#38BDF8', subsystem: 'Audio Thread' },
    { name: 'SIMD Color Engine (Rayon)', durationMs: 3.15, budgetMaxMs: 4.5, color: '#10B981', subsystem: 'Worker Thread' },
    { name: 'Tauri IPC Composition', durationMs: 2.05, budgetMaxMs: 2.33, color: '#F59E0B', subsystem: 'Webview Bridge' },
  ],
};

export const SAME_TEST_CASES: SameTestCase[] = [
  {
    id: 'test_a',
    title: 'Test A: Positive Match (Lighting Shift)',
    description: 'Target object present with 45° perspective shift and altered ambient lighting.',
    type: 'positive',
    dinov2CosineScore: 0.884,
    hnswLatencyMs: 8.4,
    siftRawMatches: 74,
    ransacInliers: 48,
    inlierRatio: 0.648,
    verdict: 'ACCEPTED',
    queryKeypoints: [
      [35, 42], [68, 55], [112, 38], [145, 78], [190, 62],
      [48, 120], [92, 110], [138, 135], [175, 128], [210, 115]
    ],
    targetKeypoints: [
      [42, 48], [74, 60], [118, 44], [150, 84], [195, 68],
      [54, 126], [98, 116], [144, 141], [181, 134], [216, 121]
    ],
    inlierPairs: [
      [0, 0], [1, 1], [2, 2], [3, 3], [4, 4],
      [5, 5], [6, 6], [7, 7], [8, 8], [9, 9]
    ],
  },
  {
    id: 'test_b',
    title: 'Test B: Adversarial Look-alike Trap',
    description: 'Same product category and identical colorway, but different item and engraving.',
    type: 'adversarial_trap',
    dinov2CosineScore: 0.792,
    hnswLatencyMs: 9.1,
    siftRawMatches: 42,
    ransacInliers: 3,
    inlierRatio: 0.071,
    verdict: 'REJECTED',
    rejectionReason: 'Failed geometric consensus: inliers (3) < 30 and ratio (0.07) < 0.45. True false-accept prevented.',
    queryKeypoints: [
      [40, 50], [80, 60], [120, 45], [160, 80], [200, 65],
      [50, 130], [90, 120], [140, 140], [180, 130], [220, 120]
    ],
    targetKeypoints: [
      [52, 90], [130, 40], [70, 160], [190, 110], [110, 85],
      [170, 45], [60, 75], [150, 150], [95, 135], [135, 125]
    ],
    inlierPairs: [
      [2, 4], [7, 7], [9, 9]
    ],
  },
  {
    id: 'test_c',
    title: 'Test C: Partial Occlusion (25% Covered)',
    description: 'Target object partially obscured behind foreground obstacle with JPEG compression.',
    type: 'occlusion',
    dinov2CosineScore: 0.761,
    hnswLatencyMs: 11.2,
    siftRawMatches: 36,
    ransacInliers: 21,
    inlierRatio: 0.583,
    verdict: 'ACCEPTED',
    queryKeypoints: [
      [55, 45], [85, 58], [125, 42], [165, 82], [195, 68],
      [65, 125], [105, 115], [145, 138], [185, 132], [215, 118]
    ],
    targetKeypoints: [
      [60, 50], [90, 62], [130, 48], [170, 88], [200, 72],
      [70, 130], [110, 120], [150, 142], [190, 136], [220, 122]
    ],
    inlierPairs: [
      [0, 0], [1, 1], [2, 2], [3, 3], [4, 4],
      [5, 5], [6, 6], [7, 7]
    ],
  },
];

export const LADDER_PROMPTS: LadderPromptCase[] = [
  {
    id: 'prompt_1',
    prompt: 'Format this POSIX timestamp 1760198400 into ISO 8601 UTC and extract day of week.',
    complexity: 'simple',
    description: 'Deterministic formatting query with zero ambiguity.',
    tiers: [
      {
        tierNumber: 1,
        model: 'gemma4:e4b-mlx',
        runtime: 'Local MLX (4-bit)',
        isLocal: true,
        costUsd: 0.00,
        latencySec: 0.84,
        confidence: 0.98,
        status: 'settled',
        output: '2025-10-11T16:00:00Z · Saturday',
      },
      {
        tierNumber: 2,
        model: 'qwen2.5:32b',
        runtime: 'Local Ollama',
        isLocal: true,
        costUsd: 0.00,
        latencySec: 2.15,
        confidence: 1.0,
        status: 'skipped',
        output: '',
      },
      {
        tierNumber: 3,
        model: 'Cloud Frontier Model',
        runtime: 'Cloud API',
        isLocal: false,
        costUsd: 0.024,
        latencySec: 4.20,
        confidence: 1.0,
        status: 'skipped',
        output: '',
      },
    ],
    finalSettledTier: 1,
    totalCostSavedPercent: 100,
    latencyFactorReduction: 5.0,
  },
  {
    id: 'prompt_2',
    prompt: 'Detect race condition in this Tokio lock-free ring-buffer head/tail CAS loop.',
    complexity: 'moderate',
    description: 'Subtle concurrency question requiring memory-ordering reasoning.',
    tiers: [
      {
        tierNumber: 1,
        model: 'gemma4:e4b-mlx',
        runtime: 'Local MLX (4-bit)',
        isLocal: true,
        costUsd: 0.00,
        latencySec: 1.12,
        confidence: 0.42,
        status: 'escalated',
        output: 'Appears safe with Relaxed ordering (Disagreement detected across samples)',
      },
      {
        tierNumber: 2,
        model: 'qwen2.5:32b',
        runtime: 'Local Ollama',
        isLocal: true,
        costUsd: 0.00,
        latencySec: 2.64,
        confidence: 0.96,
        status: 'settled',
        output: 'Relaxed ordering causes reader reordering; requires Acquire/Release fence.',
      },
      {
        tierNumber: 3,
        model: 'Cloud Frontier Model',
        runtime: 'Cloud API',
        isLocal: false,
        costUsd: 0.038,
        latencySec: 5.10,
        confidence: 1.0,
        status: 'skipped',
        output: '',
      },
    ],
    finalSettledTier: 2,
    totalCostSavedPercent: 100,
    latencyFactorReduction: 1.9,
  },
  {
    id: 'prompt_3',
    prompt: 'Prove NP-hardness reduction for multi-agent schedule consensus under 500ms cgroup timeout.',
    complexity: 'complex',
    description: 'Multi-stage formal mathematical reduction requiring deep chain-of-thought.',
    tiers: [
      {
        tierNumber: 1,
        model: 'gemma4:e4b-mlx',
        runtime: 'Local MLX',
        isLocal: true,
        costUsd: 0.00,
        latencySec: 1.45,
        confidence: 0.28,
        status: 'escalated',
        output: 'Inconclusive reduction heuristic',
      },
      {
        tierNumber: 2,
        model: 'qwen2.5:32b',
        runtime: 'Local Ollama',
        isLocal: true,
        costUsd: 0.00,
        latencySec: 3.10,
        confidence: 0.54,
        status: 'escalated',
        output: 'Reduction to 3-SAT missing step-invariance clause',
      },
      {
        tierNumber: 3,
        model: 'Cloud Frontier Model',
        runtime: 'Cloud API',
        isLocal: false,
        costUsd: 0.045,
        latencySec: 6.80,
        confidence: 0.99,
        status: 'settled',
        output: 'Formal reduction via partitioned Hamilton Path polynomial-time mapping',
      },
    ],
    finalSettledTier: 3,
    totalCostSavedPercent: 0,
    latencyFactorReduction: 1.0,
  },
];

export const FARMBOT_PRECISION_MODES: FarmBotPrecisionMode[] = [
  {
    id: 'fp32',
    label: 'PyTorch FP32 Baseline',
    fps: 8.2,
    latencyMs: 121.9,
    powerDrawWatts: 18.5,
    vramMb: 2450,
    thermalThrottling: true,
    meanAveragePrecision: 0.882,
  },
  {
    id: 'fp16',
    label: 'ONNX FP16 Half-Precision',
    fps: 22.6,
    latencyMs: 44.2,
    powerDrawWatts: 14.8,
    vramMb: 1280,
    thermalThrottling: false,
    meanAveragePrecision: 0.881,
  },
  {
    id: 'int8',
    label: 'TensorRT INT8 Quantized',
    fps: 42.4,
    latencyMs: 23.5,
    powerDrawWatts: 12.8,
    vramMb: 760,
    thermalThrottling: false,
    meanAveragePrecision: 0.876,
  },
];
