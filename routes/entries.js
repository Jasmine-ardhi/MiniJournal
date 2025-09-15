import express from 'express';
import {
    createEntry,
    getEntries,
    updateEntry,
    deleteEntry
} from '../controllers/entries.controller.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .post(protect, createEntry)
    .get(protect, getEntries);

router.route('/:id')
    .patch(protect, updateEntry)
    .delete(protect, deleteEntry);

export default router;
