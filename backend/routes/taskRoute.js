const express=require('express')
const taskController=require('../controllers/taskController')
const router=express.Router()

router.get('/view_task',taskController.getTask)
router.post('/add_task',taskController.addTask)
router.get('/edit_task/:id',taskController.editTask)
router.put('/update_task/:id',taskController.updateTask)
router.delete('/delete_task/:id',taskController.deleteTask)

module.exports=router