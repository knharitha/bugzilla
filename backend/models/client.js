const mongoose=require('mongoose')

const clientSchema=new mongoose.Schema({
    cl_name:{type:String,required:true},
    email_id:{type:String,required:true},
    cl_addr:{type:String,required:true},
    cl_phone:{type:Number,required:true},

})

module.exports=mongoose.model('clients',clientSchema)