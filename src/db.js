import mongoose from 'mongoose'

export const connectDB = async () => {  
try {
    await mongoose.connect('mongodb+srv://chrisjara0626:Edqbau7aSDXOBKB5@cluster0.muiaekd.mongodb.net/login')
    console.log('Base de datos conectada')
} catch (error) {
    console.error(error)
}}