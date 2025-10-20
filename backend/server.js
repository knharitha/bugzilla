const express=require('express')
const mongoose=require('mongoose')
const path=require('path')
const userController=require('./controllers/userController')
const empController=require('./controllers/emplController')
const clientController=require('./controllers/clientController')
const projController=require('./controllers/projController')
const bugController=require('./controllers/bugController')
const scheduleController=require('./controllers/scheduleController')
const taskController=require('./controllers/taskController')
const DashController=require('./controllers/clientDash_controller')
const EmpDash=require('./controllers/empDash_controller')
const paymentController=require('./controllers/paymentController')
const cors = require('cors')

require('./config/db')

const multer=require('multer')
const storage=multer.diskStorage({
    destination:path.join(__dirname,'uploads'),
    filename:(req,file,cb)=>{
        cb(null,Date.now()+'_'+file.originalname)
    }
})
const upload=multer({storage})

const app=express()
const port=4000
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/uploads", express.static("uploads"));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(cors()) 
//routes
const userRoute=require('./routes/userRoute')
const empRoute=require('./routes/empRoute')
const clientRoute=require('./routes/clientRoute')
const projRoute=require('./routes/projRoute')
const bugRoute=require('./routes/bugRoute')
const scheduleRoute=require('./routes/scheduleRoute')
const taskRoute=require('./routes/taskRoute')
const Dash_route=require('./routes/clientDash_route')
const empDash_route=require('./routes/empDash_route')
const paymentRoute=require('./routes/paymentRoute')
app.use('/api/user',userRoute)
app.use('/api/employee',empRoute)
app.use('/api/clients',clientRoute)
app.use('/api/projects',projRoute)
app.use('/api/bugsheet',bugRoute)
app.use('/api/schedule',scheduleRoute)
app.use('/api/task',taskRoute)
app.use('/api/client_dash',Dash_route)
app.use('/api/emp_dash',empDash_route)
app.use('/api/payment',paymentRoute)

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});





