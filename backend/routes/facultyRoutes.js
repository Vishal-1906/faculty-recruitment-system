import express from 'express';
import { getFacultyDirectory } from '../controllers/facultyController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect, admin, getFacultyDirectory);

export default router;
