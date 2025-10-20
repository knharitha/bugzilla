const express=require('express')
const Task=require('../models/task')
const Employee=require('../models/employee')
const Bugs=require('../models/bugsheet')

exports.getTask=async(req,res)=>{
    const tasks=await Task.find().populate("emp_id").populate("bug_id")
    res.json(tasks)
}

exports.addTask=async(req,res)=>{
    const{emp_id,bug_id,task_title,task_desc,task_start_date,task_end_date,task_status}=req.body
    const newTask=new Task({emp_id,bug_id,task_title,task_desc,task_start_date,task_end_date,task_status})
    await newTask.save()
    return res.status(201).json({message:'task added succefully'})
}

exports.editTask=async(req,res)=>{
    try{
        const tasks=await Task.findById(req.params.id).populate("emp_id").populate("bug_id")
        res.json(tasks)
    }
    catch(error){
        console.error("coould not fetch details of that particulra",error)
        return res.status(500).json({message:"server error"})
    }
}

exports.updateTask=async(req,res)=>{
    try{
        const task=await Task.findByIdAndUpdate(req.params.id,req.body)
        return res.status(200).json({message:'updated succeful'})
    }
    catch(err){
        console.error("could not update ")
        return res.status(500).json({message:'server error'})
    }
}

exports.deleteTask=async(req,res)=>{
    await Task.findByIdAndDelete(req.params.id,req.body)
    return res.status(200).json({message:"deleted succefully"})
}