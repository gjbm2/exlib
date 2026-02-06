import type { Book, DetectedSpine, LibraryEntry, ScanSession, Shelf, User } from './models';

// ── API Request/Response Types ─────────────────────────────────────

/** POST /api/scan/recognize — send spine images for recognition */
export interface RecognizeSpinesRequest {
  sessionId: string;
  spines: {
    spineId: string;
    /** Base64-encoded cropped spine image */
    imageBase64: string;
  }[];
}

export interface RecognizeSpinesResponse {
  results: {
    spineId: string;
    status: 'recognized' | 'unrecognized';
    book?: Book;
    ocrText?: string;
    confidence: number;
  }[];
}

/** POST /api/scan/recognize-shelf — send entire shelf photo (the "no R&D" path) */
export interface RecognizeShelfRequest {
  sessionId: string;
  /** Base64-encoded full shelf image */
  imageBase64: string;
}

export interface RecognizeShelfResponse {
  books: {
    title: string;
    author?: string;
    confidence: number;
    matchedBook?: Book;
  }[];
  rawLlmResponse?: string;
}

/** GET /api/books/search?q=... */
export interface BookSearchResponse {
  books: Book[];
  totalResults: number;
}

/** Library CRUD */
export interface AddToLibraryRequest {
  bookId: string;
  shelfId?: string;
  source: 'shelf-scan' | 'barcode' | 'manual' | 'import';
}

export interface LibraryResponse {
  entries: LibraryEntry[];
  total: number;
  page: number;
  pageSize: number;
}

/** User profile */
export interface UserProfileResponse {
  user: User;
  shelves: Shelf[];
  recentBooks: LibraryEntry[];
}
