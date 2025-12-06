import { Request, Response, NextFunction } from "express";
import { compare, hash } from 'bcrypt';
import { createToken } from "../utils/token-manager.js";
import { COOKIE_NAME } from "../utils/constants.js";
import user from "../models/user.js";

export const getAllUsers = async(req : Request, res : Response, next : NextFunction) => {
    try {
        const users = await user.find();
        return res.status(200).json({message : "OK", users});
    } catch (error) {
        console.log(error);
        return res.status(200).json({message : "ERROR", cause : error.message});
    } 
};
export const userSignup = async(req : Request, res : Response, next : NextFunction) => {
    try {
        const {name, email, password} = req.body;
        const existingUser = await user.findOne({email});
        if(existingUser){
            res.status(401).send("User already registered");
        }
        const hashedPassword = await hash(password, 10);
        const users = new user({name, email, password : hashedPassword });
        users.save();
        //create token and store cookie

        res.clearCookie(COOKIE_NAME, {
            path : "/",
            domain : "localhost",
            httpOnly : true,
            signed : true,
        });

        const token = createToken(users._id.toString(), users.email, "7d");
        const expires = new Date();
        expires.setDate(expires.getDate()+7);
        res.cookie(COOKIE_NAME, token, {
            path : "/",
            domain : "localhost",
            expires,
            httpOnly : true,
            signed : true
        });
        return res.status(201).json({message : "OK", name : users.name, email : users.email});
    } catch (error) {
        console.log(error);
        return res.status(200).json({message : "ERROR", cause : error.message});
    } 
};
export const userLogin = async(req : Request, res : Response, next : NextFunction) => {
    try {
        const { email, password} = req.body;
        const users = await user.findOne({email});
        if(!users){
            res.status(401).send("User not registered");
        }
        const isCorrectPassword = await compare(password, users.password);
        if(!isCorrectPassword){ 
            res.status(403).send("Incorrect Password!!");
        }

        //create token and store cookie

        res.clearCookie(COOKIE_NAME, {
            path : "/",
            domain : "localhost",
            httpOnly : true,
            signed : true,
        });

        const token = createToken(users._id.toString(), users.email, "7d");
        const expires = new Date();
        expires.setDate(expires.getDate()+7);
        res.cookie(COOKIE_NAME, token, {
            path : "/",
            domain : "localhost",
            expires,
            httpOnly : true,
            signed : true
        });
        return res.status(200).json({message : "OK", name : users.name, email : users.email});
         
    } catch (error) {
        console.log(error);
        return res.status(200).json({message : "ERROR", cause : error.message});
    } 
};

export const verifyUser = async(req : Request, res : Response, next : NextFunction) => {
    try {
        const users = await user.findById(res.locals.jwtData.id);
        if(!users){
            res.status(401).send("User not registered OR Token Malfunctioned");
        }

        else if(users._id.toString() !== res.locals.jwtData.id) { 
            res.status(401).send("Permissions didnt match");
        }
        
        
        return res.status(200).json({message : "OK", name : users.name, email : users.email});
         
    } catch (error) {
        console.log(error);
        return res.status(200).json({message : "ERROR", cause : error.message});
    } 
};

export const userLogout = async(req : Request, res : Response, next : NextFunction) => {
    try {

        const users = await user.findById(res.locals.jwtData.id);
        if(!users){
            res.status(401).send("User not registered OR Token Malfunctioned");
        }

        if(users._id.toString() !== res.locals.jwtData.id) { 
            res.status(401).send("Permissions didnt match");
        }
        
        res.clearCookie(COOKIE_NAME, {
            path : "/",
            domain : "localhost",
            httpOnly : true, 
            signed : true,
        });
        return res.status(200).json({message : "OK"});
         
    } catch (error) {
        console.log(error);
        return res.status(200).json({message : "ERROR", cause : error.message});
    } 
};