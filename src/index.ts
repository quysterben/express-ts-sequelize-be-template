import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/sequelize';

import { errorHandler } from './middlewares/errorHandler';
import serverRoute from './routes';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/v1', serverRoute);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();
