import type { BoundingBox } from '@exlib/core';

// ── Spine Deduplication ────────────────────────────────────────────
//
// As the user pans across a shelf, the same book spine appears in
// multiple frames. We need to deduplicate so we don't send the same
// spine to the server multiple times.
//
// Strategy: IoU (Intersection over Union) of bounding boxes across
// consecutive frames, combined with position tracking from AR anchors.

/**
 * Calculate IoU between two bounding boxes.
 * Boxes are in normalized coordinates (0-1).
 */
export function calculateIoU(a: BoundingBox, b: BoundingBox): number {
  const xOverlap = Math.max(
    0,
    Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x),
  );
  const yOverlap = Math.max(
    0,
    Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y),
  );

  const intersection = xOverlap * yOverlap;
  const areaA = a.width * a.height;
  const areaB = b.width * b.height;
  const union = areaA + areaB - intersection;

  return union === 0 ? 0 : intersection / union;
}

/** Threshold for considering two spine detections as the same spine */
const IOU_THRESHOLD = 0.4;

/**
 * Simple deduplicator that tracks known spines and filters out
 * detections that overlap with already-known ones.
 */
export class SpineDeduplicator {
  private knownSpines: { id: string; bbox: BoundingBox; timestamp: number }[] = [];

  /** Max age before a spine tracking entry expires (ms) */
  private maxAge: number;

  constructor(maxAgeMs = 30_000) {
    this.maxAge = maxAgeMs;
  }

  /**
   * Check if a detected spine is new or a duplicate.
   * Returns the existing spine ID if duplicate, or null if new.
   */
  findDuplicate(bbox: BoundingBox): string | null {
    for (const known of this.knownSpines) {
      if (calculateIoU(known.bbox, bbox) >= IOU_THRESHOLD) {
        return known.id;
      }
    }
    return null;
  }

  /** Register a new spine detection */
  register(id: string, bbox: BoundingBox, timestamp: number): void {
    this.knownSpines.push({ id, bbox, timestamp });
  }

  /** Update a known spine's position (for tracking across frames) */
  update(id: string, bbox: BoundingBox, timestamp: number): void {
    const spine = this.knownSpines.find((s) => s.id === id);
    if (spine) {
      spine.bbox = bbox;
      spine.timestamp = timestamp;
    }
  }

  /** Prune expired entries */
  prune(currentTimestamp: number): void {
    this.knownSpines = this.knownSpines.filter(
      (s) => currentTimestamp - s.timestamp < this.maxAge,
    );
  }

  /** Get count of tracked spines */
  get count(): number {
    return this.knownSpines.length;
  }

  /** Reset all tracking */
  clear(): void {
    this.knownSpines = [];
  }
}
