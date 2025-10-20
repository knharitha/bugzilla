const express=require('express')
const empController=require('../controllers/emplController')
const router=express.Router()

router.get('/viewEmp',empController.getEmployee)
router.post('/addEmp',empController.addEmployee)
router.get('/editEmp/:id',empController.getEmpById)
router.put('/updateEmp/:id',empController.updatEmployee)
router.delete('/deleteEmp/:id',empController.deleteEmployee)

module.exports=router