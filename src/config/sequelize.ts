import { Sequelize } from 'sequelize';
import config from './database';

const env = (process.env.NODE_ENV || 'development') as keyof typeof config;
const dbConfig = config[env];

const sequelize = new Sequelize({
  dialect: dbConfig.dialect,
  host: dbConfig.host,
  port: dbConfig.port,
  username: dbConfig.username,
  password: dbConfig.password,
  database: dbConfig.database,
  logging: dbConfig.logging,
  benchmark: dbConfig.benchmark,
});

export default sequelize;
