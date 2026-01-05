import express from 'express'
import productsRouter from './router'
import colors from 'colors'
import cors, { CorsOptions } from 'cors'
import morgan from 'morgan'
import db from './config/db'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec, { swaggerUiOptions } from './config/swagger'

export async function connectDB() {
  try {
    await db.authenticate()
    await db.sync()
    /*  console.log(colors.blue.bold('Conexión exitosa')) */
  } catch (error) {
    console.log(colors.red.bold('Hubo un error al intentar conectarse a la DB'))
  }
}

connectDB()

const server = express()

const corsOptions: CorsOptions = {
  origin: function (origin, callback) {
    console.log(origin)
    if (origin === process.env.FRONTEND_URL) {
      callback(null, true)
    } else {
      callback(new Error('Error de CORS'))
    }
  },
}

server.use(cors(corsOptions))
server.use(express.json())
server.use(morgan('dev'))
server.use('/api/v1/products', productsRouter)
server.use(
  '/docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, swaggerUiOptions)
)

export default server
