const express=require('express')
const Schedules=require('../models/bugschedule')
const Employee=require('../models/employee')
const Bugs=require('../models/bugsheet')

exports.getSchedule=async(req,res)=>{
    try{
    const sch=await Schedules.find().populate("emp_id").populate("bug_id")
    res.json(sch)
    }
    catch(error){
        console.error("could not fetch details",error)
        return res.status(500).json({message:"server error"})
    }
}
exports.addSchedule=async(req,res)=>{
    try{
        const{emp_id,bug_id,start_date,end_date,sh_status,sh_remark}=req.body
        const newSch= new Schedules({emp_id,bug_id,start_date,end_date,sh_remark,sh_status})
        await newSch.save()
        return res.status(201).json({message:'scheduled added succefful'})
    }
    catch(err){
        console.error("cannot add data",err)
        return res.status(500).json({message:"server error"})
    }
}

exports.editForm=async(req,res)=>{
    try{
    const sch=await Schedules.findById(req.params.id).populate("emp_id").populate("bug_id")
    res.json(sch)
    }
    catch(error){
        console.error("cannot fetch details of particular schedules")
        return res.status(500).json({message:"server error"})
    }

}

exports.updateSchedules=async(req,res)=>{
    try{
    const schedule=await Schedules.findByIdAndUpdate(req.params.id,req.body)
    return res.status(200).json({message:'updated'})
    }
    catch(error){
        console.error('cannot update',err)
        return res.status(500).json({message:'server error'})
    }
}

exports.deleteSchedules=async(req,res)=>{
    await Schedules.findByIdAndDelete(req.params.id,req.body)
    return res.status(200).json({message:'schedule deleted'})
}