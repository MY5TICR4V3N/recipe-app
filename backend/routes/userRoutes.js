import express from 'express'
import { userSignUp,userLogin,getUser } from "../recipe_controller/userController.js"
const router=express.Router()

router.post("/signUp",userSignUp)
router.post("/login",userLogin)
router.get("/user/:id",getUser)

export default router