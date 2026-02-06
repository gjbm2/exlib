import type { BoundingBox, DetectedSpine, SpineStatus } from '@exlib/core';

// ── Vision Pipeline Interfaces ─────────────────────────────────────
//
// These define the contract for platform-specific implementations.
// Mobile implements these with TFLite/MediaPipe/OpenCV native modules.
// Server implements these with sharp/tesseract/cloud vision APIs.

/** Raw frame data from camera */
export interface FrameData {
  width: number;
  height: number;
  /** Platform-specific pixel buffer reference */
  buffer: unknown;
  timestamp: number;
}

/** Result from spine detection on a single frame */
export interface SpineDetectionResult {
  spines: {
    bbox: BoundingBox;
    confidence: number;
  }[];
  processingTimeMs: number;
}

/** Spine detector — runs on-device at ~5-10fps */
export interface SpineDetector {
  /** Initialize the detector (load model, warm up) */
  init(): Promise<void>;
  /** Detect spines in a camera frame */
  detect(frame: FrameData): Promise<SpineDetectionResult>;
  /** Release resources */
  dispose(): void;
}

/** Image enhancer — crops and cleans up spine images before server upload */
export interface SpineEnhancer {
  /** Crop spine from frame using bounding box */
  crop(frame: FrameData, bbox: BoundingBox): Promise<Uint8Array>;
  /** Enhance cropped image: deskew, sharpen, normalize contrast */
  enhance(imageData: Uint8Array): Promise<Uint8Array>;
}

/** Recognition result from server */
export interface RecognitionResult {
  spineId: string;
  status: SpineStatus;
  bookId?: string;
  ocrText?: string;
  confidence: number;
}

// ── Pipeline Orchestrator ──────────────────────────────────────────

export type PipelineEvent =
  | { type: 'spine_detected'; spine: DetectedSpine }
  | { type: 'spine_recognized'; spineId: string; bookId: string; confidence: number }
  | { type: 'spine_unrecognized'; spineId: string }
  | { type: 'batch_sent'; count: number }
  | { type: 'batch_received'; count: number }
  | { type: 'error'; error: Error };

export type PipelineEventHandler = (event: PipelineEvent) => void;

/**
 * The scan pipeline orchestrates:
 * 1. Frame sampling from camera
 * 2. On-device spine detection
 * 3. Cropping & enhancement
 * 4. Deduplication across frames
 * 5. Batching & uploading to server
 * 6. Mapping results back to AR anchors
 *
 * Platform-specific implementations inject their own
 * SpineDetector and SpineEnhancer.
 */
export interface ScanPipeline {
  start(detector: SpineDetector, enhancer: SpineEnhancer): void;
  processFrame(frame: FrameData): void;
  onEvent(handler: PipelineEventHandler): void;
  stop(): void;
  getStats(): PipelineStats;
}

export interface PipelineStats {
  framesProcessed: number;
  spinesDetected: number;
  spinesRecognized: number;
  spinesPending: number;
  avgDetectionTimeMs: number;
  avgRoundTripTimeMs: number;
}
