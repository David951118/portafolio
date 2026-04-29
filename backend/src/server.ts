import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';

import healthRoutes from './routes/health';
import cvRoutes from './routes/cv';
import projectsRoutes from './routes/projects';
import githubRoutes from './routes/github';

const app = express();
const PORT = Number(process.env.PORT) || 4000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173';

const allowedOrigins = FRONTEND_ORIGIN.split(',').map((o) => o.trim());

app.use(helmet());
app.use(compression());
app.use(express.json({ limit: '64kb' }));
app.use(morgan('tiny'));
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
        return cb(null, true);
      }
      cb(new Error(`CORS blocked for origin ${origin}`));
    },
  }),
);

app.get('/', (_req, res) => {
  res.json({
    name: 'portafolio-api',
    author: 'David Sebastián Montes Zarama',
    routes: ['/api/health', '/api/cv', '/api/projects', '/api/projects/:slug', '/api/github/repos'],
  });
});

app.use('/api/health', healthRoutes);
app.use('/api/cv', cvRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/github', githubRoutes);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[error]', err.message);
  res.status(500).json({ error: 'internal_error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`portafolio-api listening on :${PORT}`);
  console.log(`allowed origins: ${allowedOrigins.join(', ')}`);
});
