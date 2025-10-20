const express = require('express')
const Employee = require('../models/employee');
const Task = require('../models/task')
const Bugs = require('../models/bugsheet')
const BugReport = require('../models/bug_report');
exports.getProfile = async (req, res) => {
  try {
    const Email = req.params.email;
    const emp = await Employee.findOne({ email_id: Email })
    if (!emp) {
      return res.status(404).json({ message: "employee not found" });
    }

    res.status(200).json(emp);
  }
  catch (err) {
    console.error("error in fetching clients", err)
    return res.status(500).json({ message: 'server error' })
  }
}
exports.editProfile = async (req, res) => {
  try {
    const email = req.params.email;
    const updatedEmp = await Employee.findOneAndUpdate({ email_id: email }, req.body, { new: true })
    if (!updatedEmp) {
      return res.status(404).json({ message: 'employee not found' })
    }
    res.json(updatedEmp)
  }
  catch (err) {
    console.error("could not update profiles")
    return res.status(500).json({ message: "server error" })
  }
}
// GET /api/tasks/new/:email



exports.getStatusTask = async (req, res) => {
  const gettask = await Task.findById(req.params.id).populate("bug_id")
  res.json(gettask)
}

exports.updateStatus = async (req, res) => {
  try {
    const { task_status } = req.body
    const task = await Task.findByIdAndUpdate(req.params.id, { task_status }, { new: true })
    if (!task) {
      return res.status(404).json({ message: "could not find the task" })
    } const bugId = task.bug_id
    const bugTasks = await Task.find({ bug_id: bugId });
    if (bugTasks.every(t => t.task_status === "completed")) {
      await Bugs.findByIdAndUpdate(bugId, { bug_status: "completed", com_date: new Date() });
    }
    res.json({ message: "Task status updated", task });
  }
  catch (err) {
    console.error("could not update status", err)
    return res.status(500).json({ error: err.message })
  }
}
exports.getNewTask = async (req, res) => {
  try {
    const email = req.params.email;
    //get employee or check employee using email logged in
    const emp = await Employee.findOne({ email_id: email });
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }
    const tasks = await Task.find({ emp_id: emp._id, task_status: "open" }).populate("bug_id")
    // if Task has a reference to Bug model
    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ message: "No open tasks found" });
    }
    res.status(200).json(tasks);
  } catch (err) {
    console.error("Error in fetching employee tasks:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getRunningTask = async (req, res) => {
  try {
    const email = req.params.email;
    // const task= await Task.find()
    const emp = await Employee.findOne({ email_id: email });
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }
    const tasks = await Task.find({ emp_id: emp._id, task_status: "progress" }).populate("bug_id")

    // if Task has a reference to Bug model
    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ message: "No progressing tasks found" });
    }

    res.status(200).json(tasks);
  } catch (err) {
    console.error("Error in fetching employee tasks:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getCompletedTask = async (req, res) => {
  try {
    const email = req.params.email;
    // const task= await Task.find()
    const emp = await Employee.findOne({ email_id: email });
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }
    const tasks = await Task.find({ emp_id: emp._id, task_status: "completed" }).populate("bug_id")

    // if Task has a reference to Bug model
    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ message: "No completed tasks found" });
    }

    res.status(200).json(tasks);
  } catch (err) {
    console.error("Error in fetching employee tasks:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// Get bug + current image via task (if needed)
exports.changeImage = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("bug_id");
    if (!task || !task.bug_id) {
      return res.status(404).json({ message: 'Task or bug not found' });
    }
    res.json(task.bug_id); // should have _id and bug_image
  } catch (err) {
    console.error("error", err);
    return res.status(500).json({ message: 'server error' });
  }
};

// Update bug image
exports.updateImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No image uploaded" });

    const newImage = req.file?.filename;
    const imagePath = `/uploads/${newImage}`;

    if (!req.params.id) return res.status(400).json({ error: "Bug ID missing" });

    const updatedBug = await Bugs.findByIdAndUpdate(
      req.params.id,
      { bug_image: imagePath },
      { new: true }
    );

    if (!updatedBug) return res.status(404).json({ error: "Bug not found" });

    res.json({ message: "Image updated", bug: updatedBug });
  } catch (err) {
    console.error("Error in updateImage:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getBugReport = async (req, res) => {
  const email = req.params.email
  try {
    const employee=await Employee.findOne({email_id:email})
    const repo = await BugReport.find({emp_id:employee._id}).populate("emp_id").populate("bug_id")
    if (!repo || repo.length === 0) {
      return res.status(404).json({ message: 'No reports for this employee' });
    }
    res.json(repo)

  }
  catch (err) {
    console.error('error in fetch ', err)
    return res.status(500).json({ error: err.message })

  }
}

exports.addBugReport = async (req, res) => {
  try {
    const { bug_id, work_percentage, report_remark } = req.body
    const email = req.params.email
    const emp = await Employee.findOne({ email_id: email })
    if (!emp) {
      return res.status(404).json({ message: "employee not found" })
    }
    const empId = emp._id
    const newreport = new BugReport({
      emp_id: empId,
      bug_id,
      work_percentage,
      report_remark
    })
    await newreport.save()
    return res.status(201).json({ message: 'bug_report saved' })
  }
  catch (err) {
    console.error("error while saving")
    return res.status(500).json({ error: err.message })
  }
}

exports.editReport = async (req, res) => {
  const getreport = await BugReport.findById(req.params.id).populate("emp_id").populate("bug_id")
  if (!getreport) {
    return res.status(404).json({ message: 'no such report exists' })
  }
  res.json(getreport)
}

exports.updateReport = async (req, res) => {
  try {
    const { bug_id, work_percentage, report_remark } = req.body
    const editreport = await BugReport.findByIdAndUpdate(
      req.params.id,
      { bug_id, work_percentage, report_remark },
      { new: true }
    ).populate("emp_id").populate("bug_id")
    if (!editreport) {
      return res.status(404).json({ message: "report not found" })
    }
    return res.status(200).json({ message: 'successfully updated', editreport })
  }
  catch (err) {
    console.error('error while updating', err)
    return res.staus(500).json({ error: err.message })
  }
}

exports.deleteBugreport = async (req, res) => {
  try {
    await BugReport.findByIdAndDelete(req.params.id, req.body)
    return res.status(200).json({ message: 'bug report deleted successfully' })
  }
  catch (err) {
    console.error('deletion not possible', err)
    return res.status(500).json({ error: err.message })
  }
}
exports.getTaskCounts = async (req, res) => {
  try {
    const email = req.params.email;
    const emp = await Employee.findOne({ email_id: email });
    console.log('employee found',emp)
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Count tasks by status
    const openCount = await Task.countDocuments({ emp_id: emp._id, task_status: "open" });
    const completedCount = await Task.countDocuments({ emp_id: emp._id, task_status: "completed" });
    const progressCount = await Task.countDocuments({ emp_id: emp._id, task_status: "progress" });

    res.status(200).json({
      open: openCount,
      completed: completedCount,
      progress: progressCount
    });

  } catch (err) {
    console.error("Error fetching task counts:", err);
    res.status(500).json({ message: "Server error" });
  }
};
