import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import entryRoutes from './routes/entries.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/entries', entryRoutes);

// Basic route
app.get('/', (req, res) => {
    res.send('MiniJournal API is running!');
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
