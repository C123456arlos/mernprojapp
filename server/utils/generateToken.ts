import jwt from 'jsonwebtoken'
// import { IUserDocument}  from '../models/user.model.ts'
import express, { type Express, type Request, type Response } from 'express'
import mongoose, { Document } from 'mongoose'
import type { IUserDocument } from '../models/user.model.ts'
export const generateToken = (res: Response, user: IUserDocument)=>{
    const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY!, { expiresIn: '1d' })
    res.cookie('token', token, { httpOnly: true, sameSite: 'strict', maxAge: 24 * 60 * 60 * 1000 })
    return token
}