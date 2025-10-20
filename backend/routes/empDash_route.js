const express=require('express')
const DashController=require('../controllers/empDash_controller')
const router=express.Router()

const multer=require('multer')
const storage=multer.diskStorage({
    destination:(req,file,cb)=>
        {cb(null,'uploads/')},
    filename:(req,file,cb)=>{
        cb(null,Date.now()+'_'+file.originalname)
    }
})
const upload=multer({storage})

router.get('/profile/:email',DashController.getProfile)
router.put('/edit_profile/:email',DashController.editProfile)

router.get('/newTask/:email',DashController.getNewTask)
router.get('/getTask/:id',DashController.getStatusTask)
router.put('/update_status/:id',DashController.updateStatus)
router.get('/runningTask/:email',DashController.getRunningTask)
router.get('/completedTask/:email',DashController.getCompletedTask)

router.get('/changeImage/:id',DashController.changeImage)
router.put('/updateImg/:id',upload.single("bug_image"),DashController.updateImage)

router.get('/getReport/:email',DashController.getBugReport)
router.post('/addReport/:email',DashController.addBugReport)
router.get('/editReport/:id',DashController.editReport)
router.put('/updateReport/:id',DashController.updateReport)
router.delete('/deleteReport/:id',DashController.deleteBugreport)
router.get('/counts/:email',DashController.getTaskCounts)

module.exports=router;