import server from './server'
import colors from 'colors'
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 4000
server.listen(4000, () => {
  console.log(colors.cyan.bold(`Desde el puerto ${PORT}`))
})
