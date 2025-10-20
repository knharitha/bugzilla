const express=require('express')
const Client=require('../models/client')
const User=require('../models/users')
const Project=require('../models/project')
const Bugsheet=require('../models/bugsheet')
exports.getClient=async(req,res)=>{
    try{
    const count = await Client.countDocuments();  // counts all clients
    console.log(count)
    const cl=await Client.find()
    res.json(cl)
    }
    catch(error){
        console.error(error)
        return res.status(500).json({message:"server error"})

    }
}

exports.addClient=async(req,res)=>{
    console.log("Received data:", req.body);

    try{
        const{cl_name,cl_phone,cl_addr,email_id,password}=req.body
        const existing=await User.findOne({email_id})
        if(existing){
            return res.status(409).json({message:"client already exists"})
        }
        const client=new Client({cl_name,cl_phone,cl_addr,email_id})
        await client.save()
        const usr=new User({email_id,password,user_type:'client'})
        await usr.save()
        return res.status(201).json({message:'client added succeffully'})
    }
    catch(error){
        console.error(error)
        return res.status(500).json({message:"server error"})
    }
}
exports.editClient=async(req,res)=>{
    try{
    const client=await Client.findById(req.params.id,req.body)
    res.json(client)
    }
    catch(err){
        console.error("no such user with the id",error)
        return res.status(500).json({message:"server error"})
    }
}

exports.updateClient=async(req,res)=>{
    try{
    const updClient=await Client.findByIdAndUpdate(req.params.id,req.body)
    return res.status(201).json({message:"client detail updates successfully"})
    }
    catch(error){
        console.error("cannot update user with id id",error)
        return res.status(500).json({message:"server error"})
    }
}


exports.deleteClient=async(req,res)=>{
    await Client.findByIdAndDelete(req.params.id,req.body)
    return res.status(200).json({message:"client details deleted successfully"})
}

exports.getLoggedInClient = async (req, res) => {
    try {
        // Get the email of the logged-in user (set via auth middleware)
        const loggedInEmail = req.user.email_id;

        // Find the matching client by email
        const client = await Client.findOne({ email_id: loggedInEmail });

        if (!client) {
            return res.status(404).json({ message: "Client not found" });
        }

        res.json(client);
    } catch (error) {
        console.error("Error fetching logged-in client:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

exports.getCounts = async (req, res) => {
  try {
    const clientcount = await Client.countDocuments();
    const projcount = await Project.countDocuments();
    const bugCount=await Bugsheet.countDocuments({bug_status:"completed"})
    const newbug=await Bugsheet.countDocuments({bug_status:'open'})

    // counts all clients
    res.json({ 
        client: clientcount,
        project:projcount,
        bug:bugCount ,
        newbug:newbug
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

   