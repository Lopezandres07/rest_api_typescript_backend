import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'

dotenv.config()

const isProd = process.env.USE_PROD_DB === 'false'
const databaseUrl = isProd
  ? process.env.DATABASE_URL
  : process.env.DATABASE_URL_DEV

const db = new Sequelize(databaseUrl, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  models: [__dirname + '/../models/**/*'],
  logging: false,
})

export default db
