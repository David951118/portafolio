import { Router } from 'express';
import projects from '../data/projects.json';

const router = Router();

router.get('/', (_req, res) => {
  res.json(projects);
});

router.get('/:slug', (req, res) => {
  const p = projects.find((x) => x.slug === req.params.slug);
  if (!p) {
    res.status(404).json({ error: 'not_found' });
    return;
  }
  res.json(p);
});

export default router;
