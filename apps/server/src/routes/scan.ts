import type { FastifyInstance } from 'fastify';
import type { RecognizeShelfRequest, RecognizeShelfResponse, RecognizeSpinesRequest, RecognizeSpinesResponse } from '@exlib/core';
import { recognizeShelfWithVisionLLM } from '../services/vision-llm.js';
import { matchBooksFromText } from '../services/book-matcher.js';

export async function scanRoutes(app: FastifyInstance) {
  /**
   * POST /api/v1/scan/recognize-shelf
   *
   * The "fast path" — send an entire shelf photo to a vision LLM
   * and get back a list of identified books. No on-device CV needed.
   * This is the quickest way to get something working.
   */
  app.post<{ Body: RecognizeShelfRequest }>('/recognize-shelf', async (request) => {
    const { sessionId, imageBase64 } = request.body;

    // Step 1: Ask vision LLM to identify books in the image
    const llmResult = await recognizeShelfWithVisionLLM(imageBase64);

    // Step 2: Match identified titles against book databases
    const books = await Promise.all(
      llmResult.books.map(async (identified) => {
        const matched = await matchBooksFromText(identified.title, identified.author);
        return {
          title: identified.title,
          author: identified.author,
          confidence: identified.confidence,
          matchedBook: matched ?? undefined,
        };
      }),
    );

    const response: RecognizeShelfResponse = {
      books,
      rawLlmResponse: llmResult.raw,
    };

    return response;
  });

  /**
   * POST /api/v1/scan/recognize
   *
   * The "proper" path — receive individual cropped spine images,
   * run OCR on each, then match against book databases.
   */
  app.post<{ Body: RecognizeSpinesRequest }>('/recognize', async (request) => {
    const { spines } = request.body;

    const results = await Promise.all(
      spines.map(async (spine) => {
        // TODO: OCR on spine.imageBase64 (Google Cloud Vision / Tesseract)
        // TODO: Match OCR text against book databases
        // For now, return placeholder
        return {
          spineId: spine.spineId,
          status: 'unrecognized' as const,
          ocrText: '',
          confidence: 0,
        };
      }),
    );

    const response: RecognizeSpinesResponse = { results };
    return response;
  });
}
