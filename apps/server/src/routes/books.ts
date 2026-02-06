import type { FastifyInstance } from 'fastify';
import type { BookSearchResponse } from '@exlib/core';
import { searchGoogleBooks, searchOpenLibrary } from '../services/book-matcher.js';

export async function bookRoutes(app: FastifyInstance) {
  /**
   * GET /api/v1/books/search?q=...
   * Search for books by title, author, or ISBN
   */
  app.get<{ Querystring: { q: string; source?: string } }>('/search', async (request) => {
    const { q, source } = request.query;

    if (!q || q.trim().length === 0) {
      return { books: [], totalResults: 0 };
    }

    // Search both APIs in parallel, merge results
    const [googleResults, olResults] = await Promise.allSettled([
      source !== 'openlibrary' ? searchGoogleBooks(q) : Promise.resolve([]),
      source !== 'google' ? searchOpenLibrary(q) : Promise.resolve([]),
    ]);

    const books = [
      ...(googleResults.status === 'fulfilled' ? googleResults.value : []),
      ...(olResults.status === 'fulfilled' ? olResults.value : []),
    ];

    const response: BookSearchResponse = {
      books,
      totalResults: books.length,
    };

    return response;
  });

  /**
   * GET /api/v1/books/isbn/:isbn
   * Look up a specific book by ISBN
   */
  app.get<{ Params: { isbn: string } }>('/isbn/:isbn', async (request) => {
    const { isbn } = request.params;

    const [googleResults, olResults] = await Promise.allSettled([
      searchGoogleBooks(`isbn:${isbn}`),
      searchOpenLibrary(`isbn:${isbn}`),
    ]);

    const books = [
      ...(googleResults.status === 'fulfilled' ? googleResults.value : []),
      ...(olResults.status === 'fulfilled' ? olResults.value : []),
    ];

    if (books.length === 0) {
      return { error: 'Book not found', isbn };
    }

    return books[0];
  });
}
