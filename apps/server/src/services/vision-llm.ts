import OpenAI from 'openai';

// ── Vision LLM Service ─────────────────────────────────────────────
//
// The "no R&D" fast path: send a shelf photo to a vision-capable LLM
// and ask it to list the books it can see. Works surprisingly well.
//
// Supports OpenAI (GPT-4o), or any OpenAI-compatible API (Gemini, etc.)
// via OPENAI_BASE_URL environment variable.

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY ?? 'not-set',
  baseURL: process.env.OPENAI_BASE_URL,
});

const SYSTEM_PROMPT = `You are a book identification assistant. You will be shown a photo of a bookshelf.
Your job is to identify every book you can see, reading the text on each spine.

For each book, provide:
- title: the full title as written on the spine
- author: the author if visible (or your best guess based on the title)
- confidence: a number from 0 to 1 indicating how sure you are

Respond ONLY with a JSON array, no other text. Example:
[
  {"title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "confidence": 0.95},
  {"title": "1984", "author": "George Orwell", "confidence": 0.9}
]

If you cannot identify any books, respond with an empty array: []
Be thorough — try to identify every single book visible, even partially obscured ones.`;

export interface VisionLLMResult {
  books: { title: string; author?: string; confidence: number }[];
  raw: string;
}

export async function recognizeShelfWithVisionLLM(
  imageBase64: string,
): Promise<VisionLLMResult> {
  const model = process.env.VISION_MODEL ?? 'gpt-4o';

  const response = await client.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${imageBase64}`,
              detail: 'high',
            },
          },
          {
            type: 'text',
            text: 'Please identify all the books you can see on this shelf.',
          },
        ],
      },
    ],
    max_tokens: 4096,
    temperature: 0.1,
  });

  const raw = response.choices[0]?.message?.content ?? '[]';

  try {
    // Extract JSON from response (handle markdown code fences)
    const jsonStr = raw.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
    const books = JSON.parse(jsonStr);
    return { books, raw };
  } catch {
    console.error('Failed to parse vision LLM response:', raw);
    return { books: [], raw };
  }
}
