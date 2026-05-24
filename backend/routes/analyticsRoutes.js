// routes/analyticsRoutes.js
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Analytics endpoint' });
});

export default router;
