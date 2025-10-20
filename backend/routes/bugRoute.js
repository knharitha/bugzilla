const express=require('express')
const bugController=require('../controllers/bugController')
const { route } = require('./userRoute')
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


router.get('/view',bugController.getBugsheet)
router.post('/add',upload.single('bug_image'),bugController.addBugs)
router.get('/edit/:id',bugController.editForm)
router.put('/update/:id',bugController.updateBugsheet)
router.delete('/delete/:id',bugController.deleteBug)
router.get('/changeImg/:id',bugController.editImage)
router.put('/updateImg/:id',upload.single('bug_image'),bugController.updateImage)
router.get('/bug_report',bugController.getBugReport)
router.get('/completed_bugs',bugController.completedBugs)


module.exports=router