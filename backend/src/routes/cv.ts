import { Router } from 'express';
import cv from '../data/cv.json';

const router = Router();

router.get('/', (_req, res) => {
  res.json(cv);
});

export default router;
