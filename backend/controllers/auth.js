import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

export const login=async(req, res)=>{

    try {

      const { email, password } = req.body;

      const user = await userModel.findOne({ email });

      if (!user) {
         return res.status(400).json({
            message: "Invalid email or password"
         });
      }

      const isMatch = await bcrypt.compare(
         password,
         user.password
      );

      if (!isMatch) {
         return res.status(400).json({
            message: "Invalid email or password"
         });
      }

      const token = jwt.sign(
         { id: user._id },
         process.env.JWT_SECRET,
         { expiresIn: "7d" }
      );

      res.json({
         message: "Login successful",
         token,
         user,
         success: true
      });

   } catch (error) {

      res.status(500).json({
         message: error.message
      });
    }

}

export const register= async(req, res)=>{    
   const {name, email, password}=req.body;
   
   const checkUser= await userModel.findOne({email});

   if(checkUser){
    return res.status(400).json({message:"User already exists", success:false});
   }

   const hashedPassword = await bcrypt.hash(password, 10);

   const user= await userModel.create({
    name,
    email,
    password: hashedPassword
   });

   const token = jwt.sign(
         { id: user._id },
         process.env.JWT_SECRET,
         { expiresIn: "7d" }
      )

   res.status(201).json({message:"User registered successfully", token, success:true});
}

