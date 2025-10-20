const mongoose=require('mongoose')

const paymentSchema=new mongoose.Schema({
    bug_id:{type:mongoose.Schema.Types.ObjectId,ref:'bugsheet'},
    pay_date:{type:Date,default:Date.now()},
    amount:{type:Number,required:true},
    status:{type:String,enum:['failed','paid'],default:'paid'}
})
module.exports=mongoose.model('payment',paymentSchema)