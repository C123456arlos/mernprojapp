import type { Document } from "mongoose"
import mongoose from "mongoose"
export interface IRestaurant{
    
    _id: mongoose.Schema.Types.ObjectId
    user: mongoose.Schema.Types.ObjectId
    restaurantName: string
    city: string
    country: string
    deliveryTime: number
    cuisines: string[]
    imageUrl: string
    menu:mongoose.Schema.Types.ObjectId[]
}
export interface IRestaurantDocument extends IRestaurant  {
    createdAt: Date
    updatedAt:Date
}

const restaurantSchema = new mongoose.Schema<IRestaurantDocument>({
    user: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true
    },
    restaurantName: {
        type: String,
        required:true
    },
    city: {
        type: String,
        required:true
    },
    country: {
        type: String,
        required:true
    },
    deliveryTime: {
        type: Number,
        required:true
    },
    cuisines: [{
        type: String,
        required:true
    }],
    menu: [{
        type: mongoose.Schema.Types.ObjectId, 
        ref:'Menu'
    }],
    imageUrl: {
        type: String,
        required:true
    }
}, {timestamps:true})
export const Restaurant= mongoose.model('Restaurant', restaurantSchema)