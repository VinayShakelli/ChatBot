import { NextFunction, Request, Response } from "express";
import user from "../models/user.js";
import { configureOpenAI } from "../config/openai-config.js";
import {OpenAI } from "openai";
import { ChatCompletionMessageParam } from "openai/resources/index.mjs";
export const generateChatCompletion = async (
    req : Request,
    res : Response,
    next : NextFunction
) =>{
    const {message} = req.body;
    try {
    const users = await user.findById(res.locals.jwtData.id);
    if(!users){
        return res.status(401).json({message : "User not registered OR Token Malfunctioned"})
    }
    //grab chats of user
    const chats = users.chats.map(({role, content}) => ({role, content})) as ChatCompletionMessageParam[];
    chats.push({content : message, role : "user"});
    users.chats.push({ content : message, role: "user"});

    //send all chats with new chats to the API
    const config = configureOpenAI();
    const openai = new OpenAI({apiKey : process.env.OPEN_AI_KEY, organization : process.env.OPEN_AI_ORGANIZATION_ID});
    const chatResponse = await openai.chat.completions.create({
        model : "gpt-3.5-turbo",
        messages : chats
    });
    users.chats.push(chatResponse.choices[0].message);
    await users.save();
    return res.status(200).json({chats : users.chats});
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ message : "Something went wrong"}); 
    }
    
}

export const sendChatsToUser = async(req : Request, res : Response, next : NextFunction) => {
    try {

        const users = await user.findById(res.locals.jwtData.id);
        if(!users){
            res.status(401).send("User not registered OR Token Malfunctioned");
        }

        if(users._id.toString() !== res.locals.jwtData.id) { 
            res.status(401).send("Permissions didnt match");
        }
        
        
        return res.status(200).json({message : "OK", chats : users.chats});
         
    } catch (error) {
        console.log(error);
        return res.status(200).json({message : "ERROR", cause : error.message});
    } 
};

export const deleteChats = async(req : Request, res : Response, next : NextFunction) => {
    try {

        const users = await user.findById(res.locals.jwtData.id);
        if(!users){
            res.status(401).send("User not registered OR Token Malfunctioned");
        }

        if(users._id.toString() !== res.locals.jwtData.id) { 
            res.status(401).send("Permissions didnt match");
        }
        //@ts-ignore
        users.chats = [];
        await users.save();
        
        return res.status(200).json({message : "OK"});
         
    } catch (error) {
        console.log(error);
        return res.status(200).json({message : "ERROR", cause : error.message});
    } 
};