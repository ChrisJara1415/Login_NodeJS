import app from './app.js'
import {connectDB} from './db.js'

connectDB()
app.listen(9090, console.log(`Escuchando en el puerto 9090`))