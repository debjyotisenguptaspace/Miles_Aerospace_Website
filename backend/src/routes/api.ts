import { Router, Request, Response } from 'express';

const router = Router();

// Placeholder endpoint – returns empty data structures
router.get('/aircraft', (req: Request, res: Response) => {
  res.json({ aircraft: [] });
});

router.get('/conflicts', (req: Request, res: Response) => {
  res.json({ conflicts: [] });
});

router.get('/weather', (req: Request, res: Response) => {
  res.json({ weather: [] });
});

router.get('/snapshot', (req: Request, res: Response) => {
  res.json({ snapshot: {} });
});

export default router;
