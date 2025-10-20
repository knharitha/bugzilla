const express=require('express')
const scheduleController=require('../controllers/scheduleController')
const { route } = require('./userRoute')

const router=express.Router()

router.get('/viewSch',scheduleController.getSchedule)
router.post('/addSch',scheduleController.addSchedule)
router.get('/editSch/:id',scheduleController.editForm)
router.put('/updateSch/:id',scheduleController.updateSchedules)
router.delete('/deleteSch/:id',scheduleController.deleteSchedules)


module.exports=router