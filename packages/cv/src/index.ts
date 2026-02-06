// @exlib/cv — computer vision utilities shared between mobile and server
//
// This package contains the logic/types for the vision pipeline.
// Actual native CV implementations (OpenCV, TFLite, MediaPipe) are
// platform-specific — this package defines the interfaces and
// orchestration logic.

export * from './pipeline';
export * from './dedup';
