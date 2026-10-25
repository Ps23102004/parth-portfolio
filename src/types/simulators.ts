// Cutroom Frame Budget & Playback Simulator Types
export interface FrameBudgetSlice {
  name: string;
  durationMs: number;
  budgetMaxMs: number;
  color: string;
  subsystem: string;
}

export interface CutroomState {
  currentFrame: number;
  totalFrames: number;
  isPlaying: boolean;
  resolution: string;
  fps: number;
  targetBudgetMs: number; // 8.33ms for 120 FPS
  measuredFrameMs: number;
  ringBufferOccupancy: number; // percentage
  simdMemoryMb: number; // 164MB
  electronMemoryMb: number; // 680MB
  slices: FrameBudgetSlice[];
}

// same Dual-Gate Homography Retrieval Simulator Types
export interface SameTestCase {
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'adversarial_trap' | 'occlusion';
  dinov2CosineScore: number;
  hnswLatencyMs: number;
  siftRawMatches: number;
  ransacInliers: number;
  inlierRatio: number;
  verdict: 'ACCEPTED' | 'REJECTED';
  rejectionReason?: string;
  queryKeypoints: [number, number][];
  targetKeypoints: [number, number][];
  inlierPairs: [number, number][];
}

// llm-ladder Cascade Simulator Types
export interface LadderPromptCase {
  id: string;
  prompt: string;
  complexity: 'simple' | 'moderate' | 'complex';
  description: string;
  tiers: {
    tierNumber: number;
    model: string;
    runtime: string;
    isLocal: boolean;
    costUsd: number;
    latencySec: number;
    confidence: number;
    status: 'settled' | 'escalated' | 'skipped';
    output: string;
  }[];
  finalSettledTier: number;
  totalCostSavedPercent: number;
  latencyFactorReduction: number;
}

// FarmBot INT8 TensorRT Types
export interface FarmBotPrecisionMode {
  id: 'fp32' | 'fp16' | 'int8';
  label: string;
  fps: number;
  latencyMs: number;
  powerDrawWatts: number;
  vramMb: number;
  thermalThrottling: boolean;
  meanAveragePrecision: number;
}
