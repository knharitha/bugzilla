const mongoose=require('mongoose')

const projSchema=new mongoose.Schema({
    proj_name:{type:String,required:true},
    client_id:{type:mongoose.Schema.Types.ObjectId,ref:'clients'},
    completed_date:{type:Date,required:true},
    exp_date:{type:Date,required:true},
    proj_descr:{type:String,required:true}
})

module.exports=mongoose.model("project",projSchema)