const express=require('express')
const DashController=require('../controllers/clientDash_controller')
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
router.get('/get_bugs/:email',DashController.getBugs)
router.post('/add_bugs',upload.single('bug_image'),DashController.addBugs)
router.get('/edit_bugs/:id',DashController.editBug)
router.put('/update_bug/:id',DashController.updateBug)

router.delete('/delete_bug/:id',DashController.deletBugs)

router.get('/completed_bugs/:email',DashController.completedBugs)

router.get('/counts/:email',DashController.getCounts)

module.exports=router;