import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken'
import mongoose from "mongoose"
declare global {
    namespace Express{
        interface Request {
            // id:string
            id: mongoose.Schema.Types.ObjectId
        }
    }
}
export const isAuthenticated = async (req: Request, res: Response, next:NextFunction) => {
    try {
        const token = req.cookies.token
        if (!token) {
            return res.status(401).json({
                success:false, message:'user not authenticated'
            })
        }
        const decode = jwt.verify(token, process.env.SECRET_KEY!) as jwt.JwtPayload
        if (!decode) {
            return res.status(401).json({ succes:false, message:'invalid token'})
        }
        req.id = decode.userId
        next()
    } catch (error) {
        return res.status(500).json({
            message:'internal server error'
        })
    }
}