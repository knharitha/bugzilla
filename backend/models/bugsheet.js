const mongoose=require('mongoose')

const bugsheetSchema=new mongoose.Schema({
    project_id:{type:mongoose.Schema.Types.ObjectId,ref:'project'},
    bug_type:{type:String,enum:['mainwork','bugs']},
    bug_priority:{type:String,enum:['high','medium','low']},
    bug_status:{type:String,enum:['open','completed','paid'],default:'open'},
    bug_title:{type:String,required:true},
    bug_descr:{type:String,required:true},
    posted_by:{type:String,required:true},
    exp_completed_date:{type:Date,required:true},
    log_date:{type:Date,default:Date.now},
    com_date: { type: Date },
    amount:{type:Number,required:true},
    bug_image:{type:String,required:true},
    isPaid:{type:Boolean,default:false}
})

module.exports=mongoose.model('bugsheet',bugsheetSchema)