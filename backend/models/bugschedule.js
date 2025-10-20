const mongoose=require('mongoose')

const scheduleSchema=new mongoose.Schema({
    emp_id:{type:mongoose.Schema.Types.ObjectId,ref:'employee'},
    bug_id:{type:mongoose.Schema.Types.ObjectId,ref:'bugsheet'},
    start_date:{type:Date},
    end_date:{type:Date},
    sh_status:{type:String},
    sh_remark:{type:String,required:true}
})

module.exports=mongoose.model('bugschedule',scheduleSchema)