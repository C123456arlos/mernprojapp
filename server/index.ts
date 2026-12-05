// stripe16
import  express  from 'express'
import dotenv from 'dotenv'
import dns from 'node:dns/promises'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import connectDB from './db/connectDB.ts'
import userRoute from './routes/user.route.ts'
import restaurantRoute from './routes/restaurant.route.ts'
import menuRoute from './routes/menu.route.ts'
import orderRoute from './routes/order.route.ts'
import path from 'path'
dns.setServers(["1.1.1.1"])
dotenv.config()
const app = express()

const PORT = process.env.PORT || 3000
const __dirname= path.resolve()
app.use(bodyParser.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
app.use(express.json())
app.use(cookieParser())
const corsOptions = {
    origin:'http://localhost:5173', credentials:true
}
app.use(cors(corsOptions))
app.use('/api/v1/user', userRoute)
app.use('/api/v1/restaurant', restaurantRoute)
app.use('/api/v1/menu', menuRoute)
app.use('/api/v1/order', orderRoute)
app.use(express.static(path.join(__dirname, '/client/dist')))
app.use('*any', (_, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'dist', 'index.html'))
})
app.listen(PORT, () => {
    connectDB()
    console.log(`server listening on port ${PORT}`)
})
