import messageModel from "../models/messageModel.js";

export const getMessages= async(req, res)=>{
    console.log(req.user)
     const messages = await messageModel.find();
   
     res.json(messages);
   }


