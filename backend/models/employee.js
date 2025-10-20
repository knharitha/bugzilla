const mongoose=require('mongoose')
const employeeSchema=new mongoose.Schema({
    emp_name:{type:String,required:true},
    email_id:{type:String,required:true},
    emp_phone:{type:Number,required:true},
    emp_address:{type:String,required:true},
    emp_gender:{type:String,enum:["male","female"],required:true},
        
})

module.exports=mongoose.model('employee',employeeSchema)