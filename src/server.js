import dotenv from 'dotenv';

dotenv.config();

import app from './app.js';
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

app.listen(PORT, HOST, () => {
  console.log(`Server running on port ${PORT}`);
});