import express from 'express';
import router from './routes/index.js';
import errorMiddleware from './middleware/errorMiddleware.js';

const app = express();

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files (untuk akses dokumen yang diupload)
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/', router);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ status: 'error', message: `Route ${req.url} not found` });
});

// Centralized error handler — HARUS paling bawah
app.use(errorMiddleware);

export default app;