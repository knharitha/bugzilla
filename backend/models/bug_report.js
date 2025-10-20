const mongoose=require('mongoose')

const bugreportSchema=new mongoose.Schema({
    emp_id:{type:mongoose.Schema.Types.ObjectId,ref:'employee'},
    bug_id:{type:mongoose.Schema.Types.ObjectId,ref:'bugsheet'},
    report_date:{type:Date,default:Date.now},
    work_percentage:{type:String,required:true},
    report_remark:{type:String,required:true}
})

module.exports=mongoose.model('bug_report',bugreportSchema)