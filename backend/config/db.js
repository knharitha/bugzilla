const mongoose=require('mongoose')

mongoose.connect('mongodb://localhost:27017/bugzilla',{useNewUrlParser:true,useUnifiedTopology:true})

.then(()=>console.log("Database connected"))
.catch((err)=>console.log("error while connecting"))