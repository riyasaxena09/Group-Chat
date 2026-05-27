import { Schema, model } from "mongoose";

const messageSchema = new Schema({
    text:{
        type: String,
        required:true
    },
    createdAt:{    
        type:Date,
        default:Date.now
    },
    userName: {
        type: String
    }

});

const messageModel= new model("Message", messageSchema);

export default messageModel;