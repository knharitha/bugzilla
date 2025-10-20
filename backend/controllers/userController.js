const express=require('express')
const mongoose=require('mongoose')
const path=require('path')
const User=require('../models/users')


exports.loginForm=async(req,res)=>{
    try{
        const {email_id,password}=req.body
        const user = await User.findOne({ email_id, password });
        if(!user){
             return res.status(401).json({message:'invalid user'})
        
        }
        return res.status(200).json({
            email_id:user.email_id,
            user_type:user.user_type
        })
    }
    catch(error){
        console.error(error)
        return res.status(500).json("server error")
    }
}

exports.getUser=async(req,res)=>{
    const user=await User.find()
    res.json(user)
}

exports.updatePassword=async(req,res)=>{
    try{
    const email=req.params.email
    const{newpassword, conf_password}=req.body
    if(newpassword !== conf_password){
        return res.status(404).json({message:"passwords do not match"})
    }
    const passUpdate=await User.findOneAndUpdate(
        {email_id:email},
        {password:newpassword},
        {new:true}
    )
    if(!passUpdate){
        return res.status(404).json({message:"no user found"})
    }

    return res.status(200).json({message:'password update successfully'})
    }
    catch(err){
        console.error('could not find anything')
        return res.status(500).json({error:err.message})
    }
}
exports.getProfile = async (req, res) => {
  try {
    const Email = req.params.email;
    const user = await User.findOne({ email_id: Email })
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    res.status(200).json(user);
  }
  catch (err) {
    console.error("error in fetching clients", err)
    return res.status(500).json({ message: 'server error' })
  }
}