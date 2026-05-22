import express from 'express';
import router from './routes/index.js';
import errorMiddleware from './middleware/errorMiddleware.js';
import './config/redis.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));

app.use('/', router);

app.use((req, res) => {
  res.status(404).json({ status: 'error', message: `Route ${req.url} not found` });
});

app.use(errorMiddleware);

export default app;