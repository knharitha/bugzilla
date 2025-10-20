const mongoose=require('mongoose')
const userSchema=new mongoose.Schema({
    email_id:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    user_type:{
        type:String,
        enum:['admin','employee','client'],
        required:true
    }
})
module.exports=mongoose.model('users',userSchema)