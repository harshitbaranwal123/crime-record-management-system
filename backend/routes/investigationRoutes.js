// routes/investigationRoutes.js
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Investigation list endpoint' });
});

router.get('/:id', (req, res) => {
  res.json({ success: true, message: 'Investigation detail endpoint' });
});

router.post('/', (req, res) => {
  res.json({ success: true, message: 'Investigation create endpoint' });
});

export default router;
