// ── API Constants ──────────────────────────────────────────────────

export const API_VERSION = 'v1';

export const ENDPOINTS = {
  // Scanning
  RECOGNIZE_SPINES: `/api/${API_VERSION}/scan/recognize`,
  RECOGNIZE_SHELF: `/api/${API_VERSION}/scan/recognize-shelf`,

  // Books
  BOOK_SEARCH: `/api/${API_VERSION}/books/search`,
  BOOK_BY_ID: `/api/${API_VERSION}/books`,
  BOOK_BY_ISBN: `/api/${API_VERSION}/books/isbn`,

  // Library
  LIBRARY: `/api/${API_VERSION}/library`,
  LIBRARY_ENTRY: `/api/${API_VERSION}/library/entry`,

  // Shelves
  SHELVES: `/api/${API_VERSION}/shelves`,

  // User
  USER_PROFILE: `/api/${API_VERSION}/user/profile`,

  // Social / Sharing
  SHARE: `/api/${API_VERSION}/share`,
} as const;

// ── External APIs ──────────────────────────────────────────────────

export const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';
export const OPEN_LIBRARY_API = 'https://openlibrary.org';
export const OPEN_LIBRARY_SEARCH = 'https://openlibrary.org/search.json';
export const OPEN_LIBRARY_ISBN = 'https://openlibrary.org/isbn';
export const OPEN_LIBRARY_COVERS = 'https://covers.openlibrary.org';

// ── Scan Settings ──────────────────────────────────────────────────

/** How often to sample frames for spine detection (ms) */
export const SPINE_DETECTION_INTERVAL_MS = 200;

/** Max spines to send in a single recognition batch */
export const RECOGNITION_BATCH_SIZE = 10;

/** Min confidence to consider a spine detection valid */
export const MIN_SPINE_CONFIDENCE = 0.5;

/** Min confidence to consider a book match valid */
export const MIN_BOOK_MATCH_CONFIDENCE = 0.7;
