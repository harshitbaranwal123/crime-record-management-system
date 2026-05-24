// routes/reportRoutes.js
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Report list endpoint' });
});

router.post('/', (req, res) => {
  res.json({ success: true, message: 'Report create endpoint' });
});

export default router;
