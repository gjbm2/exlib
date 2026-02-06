import type { Book } from '@exlib/core';
import { GOOGLE_BOOKS_API, OPEN_LIBRARY_SEARCH, OPEN_LIBRARY_COVERS } from '@exlib/core';

// ── Book Matching Service ──────────────────────────────────────────
//
// Takes text (from OCR or vision LLM) and matches against book databases.
// Uses Google Books API and OpenLibrary — both free, no keys required
// for basic usage (Google has generous anonymous quota).

/**
 * Try to match a title + optional author against book databases.
 * Returns the best match, or null if nothing found.
 */
export async function matchBooksFromText(
  title: string,
  author?: string,
): Promise<Book | null> {
  const query = author ? `${title} ${author}` : title;

  // Try Google Books first (better metadata), fall back to OpenLibrary
  const googleResults = await searchGoogleBooks(query);
  if (googleResults.length > 0) {
    return googleResults[0];
  }

  const olResults = await searchOpenLibrary(query);
  if (olResults.length > 0) {
    return olResults[0];
  }

  return null;
}

// ── Google Books API ───────────────────────────────────────────────

interface GoogleBooksVolume {
  id: string;
  volumeInfo: {
    title?: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    description?: string;
    pageCount?: number;
    categories?: string[];
    language?: string;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    industryIdentifiers?: {
      type: string;
      identifier: string;
    }[];
  };
}

export async function searchGoogleBooks(query: string, maxResults = 5): Promise<Book[]> {
  try {
    const params = new URLSearchParams({
      q: query,
      maxResults: String(maxResults),
    });

    const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
    if (apiKey) {
      params.set('key', apiKey);
    }

    const res = await fetch(`${GOOGLE_BOOKS_API}?${params}`);
    if (!res.ok) return [];

    const data = (await res.json()) as { items?: GoogleBooksVolume[] };
    if (!data.items) return [];

    return data.items.map((item) => {
      const v = item.volumeInfo;
      const isbn10 = v.industryIdentifiers?.find((i) => i.type === 'ISBN_10')?.identifier;
      const isbn13 = v.industryIdentifiers?.find((i) => i.type === 'ISBN_13')?.identifier;

      return {
        id: `google:${item.id}`,
        title: v.title ?? 'Unknown',
        authors: v.authors ?? [],
        isbn: isbn10,
        isbn13,
        publisher: v.publisher,
        publishedDate: v.publishedDate,
        pageCount: v.pageCount,
        coverImageUrl: v.imageLinks?.thumbnail?.replace('http:', 'https:'),
        thumbnailUrl: v.imageLinks?.smallThumbnail?.replace('http:', 'https:'),
        description: v.description,
        categories: v.categories,
        language: v.language,
      };
    });
  } catch (err) {
    console.error('Google Books search failed:', err);
    return [];
  }
}

// ── OpenLibrary API ────────────────────────────────────────────────

interface OpenLibraryDoc {
  key: string;
  title?: string;
  author_name?: string[];
  publisher?: string[];
  first_publish_year?: number;
  isbn?: string[];
  number_of_pages_median?: number;
  subject?: string[];
  language?: string[];
  cover_i?: number;
}

export async function searchOpenLibrary(query: string, limit = 5): Promise<Book[]> {
  try {
    const params = new URLSearchParams({
      q: query,
      limit: String(limit),
      fields: 'key,title,author_name,publisher,first_publish_year,isbn,number_of_pages_median,subject,language,cover_i',
    });

    const res = await fetch(`${OPEN_LIBRARY_SEARCH}?${params}`);
    if (!res.ok) return [];

    const data = (await res.json()) as { docs?: OpenLibraryDoc[] };
    if (!data.docs) return [];

    return data.docs.map((doc) => {
      const isbn13 = doc.isbn?.find((i) => i.length === 13);
      const isbn10 = doc.isbn?.find((i) => i.length === 10);
      const coverId = doc.cover_i;

      return {
        id: `ol:${doc.key}`,
        title: doc.title ?? 'Unknown',
        authors: doc.author_name ?? [],
        isbn: isbn10,
        isbn13,
        publisher: doc.publisher?.[0],
        publishedDate: doc.first_publish_year?.toString(),
        pageCount: doc.number_of_pages_median,
        coverImageUrl: coverId
          ? `${OPEN_LIBRARY_COVERS}/b/id/${coverId}-L.jpg`
          : undefined,
        thumbnailUrl: coverId
          ? `${OPEN_LIBRARY_COVERS}/b/id/${coverId}-M.jpg`
          : undefined,
        categories: doc.subject?.slice(0, 5),
        language: doc.language?.[0],
      };
    });
  } catch (err) {
    console.error('OpenLibrary search failed:', err);
    return [];
  }
}
