import userModel from "../models/user.model.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import cookie from 'cookie-parser';

async function registerUser(req, res) {
    
    const {username, email, password, role = 'user'} = req.body;

    const isUserAlreadyExists = await userModel.findOne({ 
        $or: [
            {username},
            {email}
        ]
    })

    if(isUserAlreadyExists) {
        return res.status(409).json({ message: "User already exists"})
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash,
        role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })
}

async function loginUser(req, res) {

    const{username, email, password} = req.body;

    const user = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })

    if(!user) {
        return res.status(401).json({ message: "Invalid Credentials"})
    }

    const isPassworValid = await bcrypt.compare(password, user.password)

    if(!isPassworValid) {
        return res.status(401).json({message: "Password is Invalid"})
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })
    
}

export {registerUser, loginUser};