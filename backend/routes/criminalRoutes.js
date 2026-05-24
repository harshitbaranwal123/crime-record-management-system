// routes/criminalRoutes.js
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Criminal list endpoint' });
});

router.get('/:id', (req, res) => {
  res.json({ success: true, message: 'Criminal detail endpoint' });
});

router.post('/', (req, res) => {
  res.json({ success: true, message: 'Criminal create endpoint' });
});

export default router;
