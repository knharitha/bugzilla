const mongoose=require('mongoose')

const taskSchema=new mongoose.Schema({
        emp_id:{type:mongoose.Schema.Types.ObjectId,ref:'employee'},
        bug_id:{type:mongoose.Schema.Types.ObjectId,ref:'bugsheet'},
        task_title:{type:String,required:true},
        task_desc:{type:String,required:true},
        task_start_date:{type:Date},
        task_end_date:{type:Date},
        task_status:{type:String,enum:['open','progress','complete'],default:'open'}
})
module.exports=mongoose.model('task',taskSchema)