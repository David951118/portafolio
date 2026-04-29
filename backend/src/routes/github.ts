import { Router } from 'express';
import { getUserRepos } from '../services/githubService';

const router = Router();

router.get('/repos', async (_req, res, next) => {
  try {
    const repos = await getUserRepos();
    res.set('Cache-Control', 'public, max-age=300');
    res.json(repos);
  } catch (err) {
    next(err);
  }
});

export default router;
