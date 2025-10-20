const express=require('express')

const projController=require('../controllers/projController')

const router=express.Router()

router.get('/proj',projController.showProj)
router.post('/addproj',projController.addProj)
router.get('/edit/:id',projController.showEdit)
router.put('/update/:id',projController.updateproject)
router.delete('/delproj/:id',projController.deleteProject)


module.exports=router