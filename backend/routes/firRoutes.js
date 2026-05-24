// routes/firRoutes.js
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'FIR list endpoint' });
});

router.get('/:id', (req, res) => {
  res.json({ success: true, message: 'FIR detail endpoint' });
});

router.post('/', (req, res) => {
  res.json({ success: true, message: 'FIR create endpoint' });
});

export default router;
