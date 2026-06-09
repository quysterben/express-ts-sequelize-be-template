import * as dotenv from 'dotenv';
dotenv.config();

const config = {
  development: {
    username: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    database: process.env.DB_NAME!,
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT),
    dialect: 'postgres' as const,
    logging: (sql: any, timing: any) => {
      console.log(`\x1b[36m[SQL]\x1b[0m ${sql}`);
      console.log(`\x1b[33m[TIME]\x1b[0m ${timing}ms`);
    },
    benchmark: true,
  },
  production: {
    username: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    database: process.env.DB_NAME!,
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT),
    dialect: 'postgres' as const,
    logging: false,
    benchmark: false,
  },
};

export default config;
