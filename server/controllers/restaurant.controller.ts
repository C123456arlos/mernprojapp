
// import express, { type Express, type Request, type Response } from 'express'
// import { Restaurant } from "../models/restaurant.model.ts"
// import uploadImageOnCloudinary from "../utils/imageUpload.ts"
// import { Order } from "../models/order.model.ts"
// export const createRestaurant = async (req:Request, res:Response) => {
//     try {
//         const { restaurantName, city, country, deliveryTime, cuisines } = req.body
//         const file = req.file
        
//         const restaurant = await Restaurant.findOne({user:req.id})
//         if (restaurant) {
//             return res.status(400).json({ success: false, message: 'restaurant already exists'})
//         }
//         if (!file) {
//             return res.status(400).json({success:false, message:'image is required'})
//         }
//         const imageUrl = await uploadImageOnCloudinary(file as Express.Multer.File)
//         await Restaurant.create({
//             user: req.id,
//             restaurantName,
//             city, country, deliveryTime, cuisines:JSON.parse(cuisines), imageUrl
//         })
//         return res.status(201).json({
//             success:false, message:'restaurant added'
//         })

//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:'internal server error'})
//     }
// }
// export const getRestaurant = async (req: Request, res: Response) => {
//     try {
//         const restaurant = await Restaurant.find({ user: req.id })
//         if (!restaurant) {
//             return res.status(404).json({success:false, message:'restaurant not found'})
//         }
//         return res.status(200).json({success:true, restaurant})
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:'internal server error'})
//     }
// }
// export const updateRestaurant = async (req: Request, res: Response) => {
//     try {
//         const { restaurantName, city, country, deliveryTime, cuisines } = req.body
//         const file= req.file
//         const restaurant = await Restaurant.findOne({ user: req.id })
//         if (!restaurant) {
//             return res.status(404).json({success:false, message:'restaurant not found'})
//         }
//         restaurant.restaurantName = restaurantName
//         restaurant.city = city
//         restaurant.country = country
//         restaurant.deliveryTime = deliveryTime
//         restaurant.cuisines = JSON.parse(cuisines)
//         if (file) {
//             const imageUrl = await uploadImageOnCloudinary(file as Express.Multer.File)
//             restaurant.imageUrl=imageUrl
//         }
//         await restaurant.save()
//         return res.status(200).json({success:true, message:'restaurant updated', restaurant})
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:'internal server error'})
//     }
// }
// export const getRestaurantOrder = async (req: Request, res: Response) => {
//     try {
//         const restaurant = await Restaurant.findOne({ user: req.id })
//         if (!restaurant) {
//             return res.status(404).json({
//                 success:false, message:'restaurant not found'
//             })
//         }
//         const orders = await Order.findById({ restaurant: restaurant._id }).populate('restaurant').populate('user')
//         return res.status(200).json({success:true, orders})
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:'internal server error'})
//     }
// }
// export const updateOrderStatus = async (req: Request, res: Response) => {
//     try {
//         const { orderId } = req.params
//         const { status } = req.body
//         const order = await Order.findById(orderId)
//         if (!order) {
//             return res.status(404).json({success:false, message:'order not found'})
//         }
//         order.status = status
//         await order.save()
//         return res.status(200).json({ success: true, message: 'status updated' })
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:'internal server error'})
//     }
// }
// export const searchRestaurant = async (req: Request, res: Response) => {
//     try {
//         const searchText = req.params.searchText || ''
//         const searchQuery = req.query.searchQuery as string || ''
//         const selectedCuisines = (req.query.selectedCuisines as string || '').split(',').filter(cuisine => cuisine)
//         const query: any = {}
//         if (searchText) {
//             query.$or = [
//                 { restaurantName: { $regex: searchText, $options: 'i' } },
//                 { city: { $regex: searchText, $options: 'i' } },
//                 { country:{$regex:searchText, $options:'i'}}]
//         }
//         if (searchQuery) {
//             query.$or = [
//                 { restaurantName: { $regex: searchText, $options: 'i' } },
//                 {cuisines:{$regex:searchQuery, $option:'i'}}
//             ]
//         }
//         // console.log(query)

//         if (selectedCuisines.length > 0) {
//     query.cuisines= {$in:selectedCuisines}
//         }
//         const restaurants = await Restaurant.find(query)
//         return res.status(200).json({success:true, data:restaurants})
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:'internal server error'})
//     }
// }
// export const getSingleRestaurant = async (req: Request, res: Response) => {
//     try {
//         const restaurantId = req.params.id
//         const restaurant = await Restaurant.findById(restaurantId).populate({
//             path: 'menu', options:{createdAt:-1}
//         })
//         if (!restaurant) {
//             return res.status(404).json({success:false, message:'restaurant not found'})
//         }
//         return res.status(200).json(restaurant)
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({ message:'internal server error'})
//     }
// }



import express, { type Express, type Request, type Response } from 'express'
import { Restaurant } from "../models/restaurant.model.ts"
import uploadImageOnCloudinary from "../utils/imageUpload.ts"
import { Order } from "../models/order.model.ts"
import type mongoose from 'mongoose'




export const createRestaurant = async (req:Request, res:Response) => {
    try {
        const { restaurantName, city, country, deliveryTime, cuisines } = req.body
        const file = req.file
        
        const restaurant = await Restaurant.findOne({user:req.id})
        if (restaurant) {
            return res.status(400).json({ success: false, message: 'restaurant already exists'})
        }
        if (!file) {
            return res.status(400).json({success:false, message:'image is required'})
        }
        const imageUrl = await uploadImageOnCloudinary(file as Express.Multer.File)
        await Restaurant.create({
            user: req.id,
            restaurantName,
            city, country, deliveryTime, cuisines:JSON.parse(cuisines), imageUrl
        })
        return res.status(201).json({
            success:false, message:'restaurant added'
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const getRestaurant = async (req: Request, res: Response) => {

    try {
    
        const restaurant = await Restaurant.findOne({ user: req.id }).populate('menu')
        if (!restaurant) {
            return res.status(404).json({restaurant:[], success:false, message:'restaurant not found'})
        }
        return res.status(200).json({success:true, restaurant})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const updateRestaurant = async (req: Request, res: Response) => {
    try {
        const { restaurantName, city, country, deliveryTime, cuisines } = req.body
        const file= req.file
        const restaurant = await Restaurant.findOne({ user: req.id })
        if (!restaurant) {
            return res.status(404).json({success:false, message:'restaurant not found'})
        }
        restaurant.restaurantName = restaurantName
        restaurant.city = city
        restaurant.country = country
        restaurant.deliveryTime = deliveryTime
        restaurant.cuisines = JSON.parse(cuisines)
        if (file) {
            const imageUrl = await uploadImageOnCloudinary(file as Express.Multer.File)
            restaurant.imageUrl=imageUrl
        }
        await restaurant.save()
        return res.status(200).json({success:true, message:'restaurant updated', restaurant})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const getRestaurantOrder = async (req: Request, res: Response) => {
    try {
        const restaurant = await Restaurant.findOne({ user: req.id })
        if (!restaurant) {
            return res.status(404).json({
                success:false, message:'restaurant not found'
            })
        }
        
        const orders = await Order.find({ restaurant:restaurant._id })
            .populate('restaurant').populate('user')
        return res.status(200).json({success:true, orders})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const updateOrderStatus = async (req: Request, res: Response) => {
    try {
        const { orderId } = req.params
        const { status } = req.body
        const order = await Order.findById(orderId)
        if (!order) {
            return res.status(404).json({success:false, message:'order not found'})
        }
        order.status = status
        await order.save()
        return res.status(200).json({ success: true, status:order.status, message: 'status updated' })
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const searchRestaurant = async (req: Request, res: Response) => {
    try {
        const searchText = req.params.searchText || ''
        const searchQuery = req.query.searchQuery as string || ''
        const selectedCuisines = (req.query.selectedCuisines as string || '').split(',').filter(cuisine => cuisine)
        const query: any = {}
        if (searchText) {
            query.$or = [
                { restaurantName: { $regex: searchText, $options: 'i' } },
                { city: { $regex: searchText, $options: 'i' } },
                { country:{$regex:searchText, $options:'i'}}]
        }
        if (searchQuery) {
            query.$or = [
                { restaurantName: { $regex: searchQuery, $options: 'i' } },
                {cuisines:{$regex:searchQuery, $options:'i'}}
            ]
        }
    

        if (selectedCuisines.length > 0) {
            query.cuisines = { $in: selectedCuisines }
        }
        const restaurants = await Restaurant.find(query)
        return res.status(200).json({success:true, data:restaurants})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const getSingleRestaurant = async (req: Request, res: Response) => {
    try {
        const restaurantId = req.params.id
        const restaurant = await Restaurant.findById(restaurantId).populate({
            path: 'menu', options:{createdAt:-1}
        })
        if (!restaurant) {
            return res.status(404).json({success:false, message:'restaurant not found'})
        }
        return res.status(200).json({success:true,restaurant})
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message:'internal server error'})
    }
}

