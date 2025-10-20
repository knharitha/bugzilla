const express=require('express')
const Employee=require('../models/employee')
const User=require('../models/users')

exports.getEmployee=async(req,res)=>{
    try{
    const emp=await Employee.find()
    res.json(emp)
    }
    catch(err){
        console.error(err)
        return res.status(500).json({message:"server error"})
    }
}
exports.addEmployee=async(req,res)=>{
    console.log("Received data:", req.body);
    try{
        
        const{emp_name,emp_gender,email_id,emp_address,emp_phone,password}=req.body
        const existingUsr=await Employee.findOne({email_id})
        if(existingUsr){
            return res.status(401).json({message:"employee already exists"})
        }
        const emp= new Employee({emp_name,email_id,emp_phone,emp_address,emp_gender})
        await emp.save()
        const user= new User({email_id,password,user_type:"employee"})
        await user.save()
        return res.status(201).json({message:"employee saved succesfully"})
    }
    catch(err){
        console.error(" Backend Error:", err)        
        return res.status(500).json({message:"server error"})
    }
}

exports.getEmpById=async(req,res)=>{
   try{
    const emp=await Employee.findById(req.params.id,req.body)
    res.json(emp)
    }
    catch(error){
        console.error(" Backend Error:", err)        
        return res.status(500).json({message:"server error"})
    }
}
exports.updatEmployee=async(req,res)=>{
    try{
        const emp=await Employee.findByIdAndUpdate(req.params.id,req.body)
        return res.status(200).json({message:"employee updated"})
    }
    catch(error){
        console.error(" Backend Error:", err)        
        return res.status(500).json({message:"server error"})
    }
}

exports.deleteEmployee=async(req,res)=>{
    await Employee.findByIdAndDelete(req.params.id)
    return res.status(200).json({message:'employee deleted succefully'})
}