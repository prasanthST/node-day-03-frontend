import express from 'express'
import { createTeamLead, getallTl, getAssignedEmp } from '../Controller/Teamlead.controller.js'

const router = express.Router()

router.post("/create/tl", createTeamLead)
router.get('/all/tl',getallTl)
router.get('/assigned/emp/:id',getAssignedEmp)


export default router 