import express from 'express'
import { createEmp, deleteemp, editemp, getAllEmp, getEmpById } from '../Controller/Employee.controller.js'

const router = express.Router()

router.post('/create/emp', createEmp)
router.get('/get/allemp', getAllEmp)
router.get('/getempby/:id', getEmpById)
router.get('edit/:id', editemp)
router.delete('/del/:id',deleteemp)

export default router 