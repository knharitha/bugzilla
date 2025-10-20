const express=require('express')

const Project=require('../models/project')
const Client=require('../models/client')


exports.showProj=async(req,res)=>{
    try{
    const proj=await Project.find().populate("client_id","cl_name")
    res.json(proj)
    }
    catch(error){
        console.error("cannot fetch project details",error)
        return res.status(500).json({message:"server error"})
    }
}

exports.addProj=async(req,res)=>{
    try{
    const{proj_name,client_id,completed_date,exp_date,proj_descr}=req.body
    const proj=new Project({proj_name,client_id,completed_date,exp_date,proj_descr})
    await proj.save()
    return res.status(201).json({message:"project details added succeffully"})
}
catch(error){
    console.error("could not add details")
    return res.status(500).json({message:"server error"})
}
}


exports.showEdit=async(req,res)=>{
    try{
    const proj=await Project.findById(req.params.id,req.body).populate('client_id','cl_name')
    res.json(proj)
    }
    catch(error){
        console.error("cannot fetch project details",error)
        return res.status(500).json({message:"server error"})
    }
}

exports.updateproject=async(req,res)=>{
    try{
        const proj=await Project.findByIdAndUpdate(req.params.id,req.body)
        return res.json({message:"project details updated"})
    }
    catch(error){
    console.error("cannot fetch project details",error)
    return res.status(500).json({message:"server error"})  
    }
}
exports.deleteProject=async(req,res)=>{
    await Project.findByIdAndDelete(req.params.id)
    return res.status(200).json({message:'project deleted succefully'})
}