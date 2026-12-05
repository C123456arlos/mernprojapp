// import {  Request, Response  } from "express"
import express, { type Express, type Request, type Response } from 'express';
import { User } from "../models/user.model.ts"
import bcrypt from '../node_modules/bcryptjs/umd/index.js'
import crypto from 'crypto'
import cloudinary from "../utils/cloudinary.ts"
import { generateVerificationCode } from "../utils/generateVerificationCode.ts"
// import { generateToken } from "../utils/generateToken.ts"
import { sendPasswordResetEmail, sendResetSuccessEmail, sendVerificationEmail, sendWelcomeEmail } from "../mailtrap/email.ts"
import { generateToken } from '../utils/generateToken.ts';



export const signup = async (req: Request, res: Response) => {
    try {
        const { fullname, email, password, contact } = req.body
        let user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({success:false, message:'user already exists with this email'})
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const verificationToken= generateVerificationCode()
        user = await User.create({
            fullname, email, password: hashedPassword, contact: Number(contact),
            verificationToken, verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000,
            
        })
        generateToken(res, user)
        await sendVerificationEmail(email, verificationToken)
        // await sendSimpleMessage(email)
        const userWithoutPassword= await User.findOne({email}).select('-password')
        return res.status(201).json({
            success: true, message: 'account created successfully',
            user:userWithoutPassword
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({success:false, message:'incorrect email or password'})
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if (!isPasswordMatch) {
            return res.status(400).json({success:false, message:'incorrect email or password'})
        }
        generateToken(res, user)
        user.lastLogin = new Date()
        await user.save()
        const userWithoutPassword = await User.findOne({ email }).select('-password')
        return res.status(200).json({success:true, message:`${user.fullname}`, user:userWithoutPassword})
    } catch (error) {
        console.error(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const verifyEmail = async (req: Request, res: Response) => {
    try {
        const { verificationCode } = req.body
        const user = await User.findOne({ verificationToken: verificationCode, verificationTokenExpiresAt: { $gt: Date.now() } }).select('-password')
        if (!user) {
            return res.status(400).json({success:false, message:'invalid or expired verificaton token'})
        }
        user.isVerified = true
        user.verificationToken = undefined
        user.verificationTokenExpiresAt = undefined
        await user.save()
        await sendWelcomeEmail(user.email, user.fullname)
        return res.status(200).json({success:true, message:'email verified successfully', user})
    } catch (error) {
        console.error(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const logout = async (_: Request, res: Response) => {
    try {
        return res.clearCookie('token').status(200).json({success:true, message:'logged out successfully'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const forgotPassword = async (req: Request, res: Response) => {
    try {
        const { email } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                success:false, message:'user doesn\'t exist'
            })
        }
        const resetToken = crypto.randomBytes(40).toString('hex')
        const resetTokenExpiresAt = new Date(Date.now() + 1 * 60 * 60 * 1000)
        user.resetPasswordToken = resetToken
        user.resetPasswordTokenExpiresAt = resetTokenExpiresAt
        await user.save()
        await sendPasswordResetEmail(user.email, `${process.env.FRONTEND_URL}/resetpassword/${resetToken}`)
        return res.status(200).json({success:true, message:'password reset link sent'})
    } catch (error) {
        console.error(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const resetPassword = async (req: Request, res: Response) => {
    try {
        const { token } = req.params
        const { newPassword } = req.body
        const user = await User.findOne({ resetPasswordToken: token, resetPasswordTokenExpiresAt: { $gt: Date.now() } })
        if (!user) {
            return res.status(400).json({success:false, message:'invalid or expired verification token'})
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10)
        user.password = hashedPassword
        user.resetPasswordToken = undefined
        user.resetPasswordTokenExpiresAt = undefined
        await user.save()
        await sendResetSuccessEmail(user.email, )
        return res.status(200).json({success:true, message:'password reset successfully'})
    } catch (error) {
        console.error(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const checkAuth = async (req: Request, res: Response)=> {
    try {
        const userId = req.id
        const user = await User.findById(userId).select('-password')
        if (!user) {
            return res.status(400).json({
                success:false, message:'user not found'
            })
        }
        return res.status(200).json({ success: true, user })
    } catch (error) {
        console.error(error)
        return res.status(500).json({message:'internal server error'})
    }
}
export const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.id
        const { fullname, email, address, city, country, profilePicture } = req.body
        let cloudResponse: any
        cloudResponse = await cloudinary.uploader.upload(profilePicture)
        const updatedData = { fullname, email, address, city, country, profilePicture }
        const user = await User.findByIdAndUpdate(userId, updatedData, { new: true }).select('-password')
        return res.status(200).json({ success: true, user, message: 'profile updated successfully' })
    } catch (error) {
        console.error(error)
        return res.status(500).json({message:'internal server error'})
    }
}