const mongoose=require('mongoose')

const bankSchema=new mongoose.Schema({
    card_no:{type:String,required:true},
    cvv:{type:String,required:true},
    exp_month:{type:String,required:true},
    exp_year:{type:String,required:true},
    amount:{type:Number,required:true},

})
module.exports=mongoose.model('bank',bankSchema)