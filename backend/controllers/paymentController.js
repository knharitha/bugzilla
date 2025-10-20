const Bank = require("../models/bank");
const Payment = require("../models/payment");
const Bug = require("../models/bugsheet");
const Project=require('../models/project');
const { model } = require("mongoose");

exports.getBugsheetById = async (req, res) => {
  try {
    const { bugId } = req.params; // extract bugId from URL
    const bug = await Bug.findById(bugId).populate('project_id', 'proj_name');

    if (!bug) {
      return res.status(404).json({ message: "Bug not found" });
    }

    res.json(bug);
  } catch (error) {
    console.error("Error while fetching bug by ID:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.processPayment = async (req, res) => {
  try {
    const { card_no, exp_month, exp_year, cvv, amount, bugId } = req.body;

    if (!card_no || !exp_month || !exp_year || !cvv || !amount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const bank = await Bank.findOne({
      card_no: String(card_no).trim(),
      cvv: String(cvv).trim(),
      exp_month: String(exp_month).trim(),
      exp_year: String(exp_year).trim(),
    });

    if (!bank) {
      return res.status(400).json({ message: "Invalid Card Details" });
    }

    const amt = Number(amount);
    if (bank.amount < amt) {
      return res.status(400).json({ message: "Insufficient Funds" });
    }

    bank.amount -= amt;
    await bank.save();

    const payment = await Payment.create({
      bug_id: bugId,
      amount: amt,
      status: "paid",
    });

    await Bug.findByIdAndUpdate(bugId, { isPaid: true });

    return res.json({
      message: `Payment of ₹${amt} for Bug ${bugId} successful!`,
      payment,
    });
  } catch (err) {
    console.error("Payment error", err);
    res.status(500).json({ message: "Payment failed" });
  }
};
exports.makePayment=async(req,res)=>{
    const{amount,bugId}=req.body
    await Bug.findByIdAndUpdate(bugId,{isPaid:true},{new:true})
    return res.json({message:`payment of₹${amount} for Bug ${bugId} successful `})
}

exports.getPaymentDetails=async(req,res)=>{
  try{
  const details=await Payment.find()
  .populate("bug_id").populate({
    path:"bug_id",
    populate:{
      path:"project_id",
      populate:{
        path:"client_id",
        model:"clients"
      },
      model:'project'
    },
    model:'bugsheet'
  })
 if (!details || details.length === 0) {
      return res.status(404).json({ message: "Payment details cannot be fetched" });
    }
return res.status(200).json(details);
}
   catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
}