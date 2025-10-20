const express = require('express')
const Client = require('../models/client');
const { findOne } = require('../models/task');
const Bug=require('../models/bugsheet')
const Project=require('../models/project');
const { populate } = require('../models/bank');
const { model } = require('mongoose');
exports.getProfile = async (req,res) => {
    try {
        const Email = req.params.email;
        const client = await Client.findOne({ email_id: Email })
        if (!client) {
            return res.status(404).json({ message: "Client not found" });
        }

        res.status(200).json(client);
    }
    catch (err) {
        console.error("error in fetching clients",err)
        return res.status(500).json({message:'server error'})
     }
}
exports.editProfile = async (req, res) => {
    try {
        const email = req.params.email;
        const updatedClient = await Client.findOneAndUpdate(
            { email_id: email },
            req.body,
            { new: true }
        );

        if (!updatedClient) {
            return res.status(404).json({ message: "Client not found" });
        }

        res.json(updatedClient);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getBugs = async (req, res) => {
  try {
    const email = req.params.email;
    const client = await Client.findOne({ email_id: email });

    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }

    // Filter directly on Bug model by matching project_id of that client
    const bugs = await Bug.find()
      .populate({
        path: "project_id",
        match: { client_id: client._id },
      })
      .lean();

    // Remove bugs with no project_id (because match failed)
    const filteredBugs = bugs.filter((bug) => bug.project_id);

    res.json(filteredBugs);
  } catch (err) {
    console.error("Error fetching bugs:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.addBugs=async(req,res)=>{
    try{
        console.log("content",req.body)
        console.log("file",req.file)
        const{project_id,bug_type,bug_priority,bug_status,bug_title,bug_descr,posted_by,exp_completed_date,amount}=req.body
        const image=req.file? `/uploads/${req.file.filename}`:null;
        const add_bug=new Bug({
            project_id,
            bug_type,
            bug_priority,
            bug_status,
            bug_descr,
            bug_image:image,
            posted_by,
            bug_title,
            amount,
            exp_completed_date
        })
        await add_bug.save()
        return res.status(201).json({message:"bugsheet added successfully"})
    }
    catch(error){
        console.error("cannot added",error)
        return res.status(500).json({message:'server error'})
    }
}
exports.editBug=async(req,res)=>{
    const fetchbug=await Bug.findById(req.params.id)
    res.json(fetchbug)
}

exports.updateBug=async(req,res)=>{
    const bugId=req.params.id
    const updateBug=await Bug.findByIdAndUpdate(bugId,req.body,{new:true})
    if (!updateBug) {
      return res.status(404).json({ message: "Bugsheet not found" });
    }

    res.status(200).json({
      message: "Bugsheet updated successfully",
      data: updateBug
    });
}


exports.deletBugs=async(req,res)=>{
    await Bug.findByIdAndDelete(req.params.id,req.body)
    return res.status(200).json({message:"delted sucess"})
}

exports.completedBugs = async (req, res) => {
    const email = req.params.email;
    console.log("Received email:", email);

    try {
        // 1. Find client first
        const client = await Client.findOne({ email_id: email });
        console.log("fetched client",client)
        if (!client) {
            console.log("Client not found for email:", email);
            return res.status(404).json({ message: "Client not found" });
        }

        // 2. Get completed bugs where project belongs to this client
        const bugs = await Bug.find({ bug_status: 'completed' })
            .populate({
                path: "project_id",
                match: { client_id: client._id }, // match by ObjectId instead of nested populate
            });

        // 3. Filter valid project matches
        const filteredBugs = bugs.filter(bug => bug.project_id !== null);

       if (filteredBugs.length === 0) {
    return res.json([]); // no bugs, but valid response
}

res.json(filteredBugs);


        res.json(filteredBugs);
    } catch (err) {
        console.error('Could not find bugs:', err);
        return res.status(500).json({ error: err.message });
    }
};
exports.getCounts = async (req, res) => {
    const email = req.params.email;
    console.log("Received email:", email);

    try {
        // 1. Find client first
        const client = await Client.findOne({ email_id: email });
        console.log("fetched client",client)

    if (!client) return res.status(404).json({ message: "Client not found" });

    const projects = await Project.find({ client_id: client._id }).select("_id");
    const projectIds = projects.map(p => p._id);
  console.log("Project IDs:", projectIds);

    const completed = await Bug.countDocuments({ project_id: { $in: projectIds }, bug_status: "completed" });
    const open = await Bug.countDocuments({ project_id: { $in: projectIds }, bug_status: "open" });

    res.json({ projects: projects.length, completed, open });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
