import express from 'express'
import { isAuthenticated } from '../middleware/isAuthenticated.ts'
import upload from '../middleware/multer.ts'
import { addMenu, editMenu } from '../controllers/menu.controller.ts'
const router = express.Router()
router.route('/').post(isAuthenticated, upload.single('image'), addMenu)
router.route('/:id').put(isAuthenticated, upload.single('image'), editMenu)

export default router