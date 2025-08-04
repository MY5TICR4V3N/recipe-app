import User from "../model/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const userSignUp= async(req,res)=>{
    const {email,password}=req.body
    if(!email || !password)
    {
        return res.status(400).json({message:"email and password required"})
    }
    let user = await User.findOne({email})
    if(user){
        return res.status(400).json({error:"email already exist"})
    }
    const hashpwd= await bcrypt.hash(password,10)
    const newUser=await User.create({
        email,password:hashpwd
    })
    let token=jwt.sign({email,id:newUser._id},process.env.SECRET_KEY,)
    return res.status(200).json({token, user:newUser})

}

const userLogin= async(req,res)=>{
    const {email,password}=req.body
    if(!email || !password)
    {
        return res.status(400).json({message:"email and password required"})
    }
    let user = await User.findOne({email})
    if(user && await bcrypt.compare(password, user.password)){
        let token=jwt.sign({email,id:user._id},process.env.SECRET_KEY,)
        return res.status(200).json({token,user})
    }
    else{
        console.log("invalid")
        return res.status(400).json({error:"invalid credientials"})
    }
    
}

const getUser= async(req,res)=>{
    const user=await User.findById(req.params.id)
    res.json({email:user.email})
}

export {userLogin, userSignUp, getUser};