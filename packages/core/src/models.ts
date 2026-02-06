// ── Book & Library Models ──────────────────────────────────────────

export interface Book {
  id: string;
  title: string;
  authors: string[];
  isbn?: string;
  isbn13?: string;
  publisher?: string;
  publishedDate?: string;
  pageCount?: number;
  coverImageUrl?: string;
  thumbnailUrl?: string;
  description?: string;
  categories?: string[];
  language?: string;
}

export interface LibraryEntry {
  id: string;
  bookId: string;
  book: Book;
  userId: string;
  addedAt: string;
  source: ScanSource;
  shelfId?: string;
  notes?: string;
  rating?: number;
  readStatus: ReadStatus;
}

export type ReadStatus = 'unread' | 'reading' | 'read' | 'want-to-read';

export type ScanSource = 'shelf-scan' | 'barcode' | 'manual' | 'import';

// ── Scanning Models ────────────────────────────────────────────────

export interface ScanSession {
  id: string;
  userId: string;
  startedAt: string;
  completedAt?: string;
  status: ScanSessionStatus;
  frames: ScanFrame[];
  results: ScanResult[];
}

export type ScanSessionStatus = 'scanning' | 'processing' | 'complete' | 'failed';

export interface ScanFrame {
  id: string;
  sessionId: string;
  capturedAt: string;
  imageUri: string;
  /** Device pose at capture time (from ARKit/ARCore) */
  pose?: DevicePose;
  spines: DetectedSpine[];
}

export interface DevicePose {
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number; w: number };
}

export interface DetectedSpine {
  id: string;
  frameId: string;
  /** Bounding box in normalized image coordinates (0-1) */
  bbox: BoundingBox;
  /** Cropped & enhanced spine image URI */
  croppedImageUri?: string;
  /** Recognition status */
  status: SpineStatus;
  /** Matched book, if recognized */
  bookId?: string;
  /** OCR text extracted from spine */
  ocrText?: string;
  /** Confidence score 0-1 */
  confidence?: number;
  /** World-space anchor for AR overlay */
  worldAnchor?: WorldAnchor;
}

export type SpineStatus = 'detected' | 'processing' | 'recognized' | 'unrecognized' | 'duplicate';

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WorldAnchor {
  id: string;
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number; w: number };
}

// ── User & Social Models ───────────────────────────────────────────

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: string;
  bookCount: number;
  shelfCount: number;
}

export interface Shelf {
  id: string;
  userId: string;
  name: string;
  description?: string;
  isPublic: boolean;
  bookCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ShareLink {
  id: string;
  userId: string;
  shelfId?: string;
  slug: string;
  url: string;
  createdAt: string;
  viewCount: number;
}
