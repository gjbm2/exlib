import Fastify from 'fastify';
import cors from '@fastify/cors';
import { scanRoutes } from './routes/scan.js';
import { bookRoutes } from './routes/books.js';

const server = Fastify({ logger: true });

await server.register(cors, { origin: true });

// Routes
await server.register(scanRoutes, { prefix: '/api/v1/scan' });
await server.register(bookRoutes, { prefix: '/api/v1/books' });

// Health check
server.get('/health', async () => ({ status: 'ok', timestamp: new Date().toISOString() }));

const port = parseInt(process.env.PORT ?? '3001', 10);
const host = process.env.HOST ?? '0.0.0.0';

try {
  await server.listen({ port, host });
  console.log(`exlib server running on ${host}:${port}`);
} catch (err) {
  server.log.error(err);
  process.exit(1);
}
