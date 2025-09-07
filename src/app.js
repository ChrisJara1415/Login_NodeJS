import exp from 'express'
import morgan from 'morgan'
import authRoutes from './routes/auth.routes.js'

const app = exp()

app.use(morgan('dev'))
app.use(exp.json())
app.use('/api', authRoutes)

export default app