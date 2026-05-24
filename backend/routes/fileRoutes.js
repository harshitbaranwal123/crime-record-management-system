// routes/fileRoutes.js
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'File list endpoint' });
});

router.post('/', (req, res) => {
  res.json({ success: true, message: 'File upload endpoint' });
});

export default router;
