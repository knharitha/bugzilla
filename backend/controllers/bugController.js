const express=require('express')
const Bugsheet=require('../models/bugsheet')
const project=require('../models/project')
const BugReport=require('../models/bug_report')


exports.getBugsheet=async(req,res)=>{
    try{
    const bug=await Bugsheet.find().populate('project_id','proj_name')
    res.json(bug)

}
catch(error){
    console.error("error while fetching",error)
    return res.status(500).json({message:"server error"})
}
}
exports.addBugs = async (req, res) => {
    try {
        console.log("Body:", req.body);
        console.log("File:", req.file);
        const { project_id, bug_type, bug_priority, bug_status, bug_descr, bug_title, posted_by, amount, exp_completed_date } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : null;
        const bugs = new Bugsheet({
            project_id,
            bug_type,
            bug_priority,
            bug_status,
            bug_descr,
            bug_image: image,
            posted_by,
            bug_title,
            amount,
            exp_completed_date
        });
        await bugs.save();
        return res.status(201).json({ message: 'Bug sheet added successfully' });

    } catch (error) {
        console.error('Error occurred while adding:', error); // Log the actual error
        return res.status(500).json({ message: "Server error occurred", error: error.message });
    }
};
exports.editForm=async(req,res)=>{
    console.log("Incoming bug ID:", req.params.id);

    try{
    const bug=await Bugsheet.findById(req.params.id).populate('project_id','proj_name')
    res.json(bug)
    }
    catch(error){
        console.error("cannot fetch the details of the bug",error)
        return res.status(500).json({message:"server error occured"})
    }
}
exports.updateBugsheet=async(req,res)=>{
    try{
    const bug=await Bugsheet.findByIdAndUpdate(req.params.id,req.body)
    return res.status(200).json({message:"bug details update succefully"})
    }
    catch(err){
        console.log('cannot update details',err)
        return res.status(500).json({message:"server error"})
    }
}
exports.deleteBug=async(req,res)=>{
    await Bugsheet.findByIdAndDelete(req.params.id,req.body)
    res.status(200).json({message:'deleted'})
}


exports.editImage=async(req,res)=>{
    try{
    const image=await Bugsheet.findById(req.params.id)
    res.json(image)
    }
    catch(err){
        console.error('could not fetch image',err)
        return res.status(500).json({message:"server error"})
    }
}

exports.updateImage=async(req,res)=>{
    try{
    const newImage=req.file?.filename
    if(newImage){
        const imagePath=`/uploads/${newImage}`
         //to change the path also
        const updImage=await Bugsheet.findByIdAndUpdate(req.params.id,
            {bug_image:imagePath},{new:true})
        return res.status(200).json(updImage)
    }
    }
    catch(err){
        console.error('could not update image',err)
        return res.status(500).json({message:"server error"})  }
}

exports.getBugReport=async(req,res)=>{
  try{
   const repo = await BugReport.find()
      .populate("emp_id")
      .populate({
        path: "bug_id",
        populate: {
          path: "project_id",
          model: "project" // Ensure this matches your Mongoose model name
        }
      });
  if(!repo){
    return res.status(404).json({message:'no reports on working bugs'})
  }
  res.json(repo)

  }
  catch(err){
    console.error('error in fetch ',err)
    return res.status(500).json({error:err.message})

  }
}

exports.completedBugs=async(req,res)=>{
    try{
        const bugs=await Bugsheet.find({bug_status:'completed'}).populate("project_id")
        if(!bugs){
            return res.status(404).json({message:'none bugs are completed'})
        }
        res.json(bugs)
    } catch(err){
        console.error('could not find bugs',err)
        return res.status(500).json({error:err.message})   }
}