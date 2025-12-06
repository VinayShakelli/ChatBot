import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { COOKIE_NAME } from "./constants.js";


export const createToken = (id : string , email : string, expiresIn : string) => {
    const payload = {id, email};
    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {expiresIn,});
    return token;
}

export const verifyToken = async(req : Request, res : Response, next : NextFunction) =>{
    try {
        const token = req.signedCookies[`${COOKIE_NAME}`];
        //console.log(token);
        if(token){
        return new Promise<void>((resolve, reject) => {
            return jwt.verify(token, process.env.JWT_SECRET, (err, success) => {
                //console.log("hi there from verifyToken",err,success)
                if(err) {
                    reject(err.message);
                    return res.status(401).json({message: "Token Expired"});
                }else{
                    resolve();
                    res.locals.jwtData = success;
                    return next();
                }
            });
        })
    }
    else{
        return res.status(401).json({message : "no token found"});
    }
        
    } catch (error) {
        console.log(error);
        
    }

};