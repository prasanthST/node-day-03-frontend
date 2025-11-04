import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import DbCollection from './Database/DBconfig.js'
import emprouter from './Routers/Employee.router.js'
import Teamleadrouter from './Routers/Teamlead.router.js'
dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.get('/' , (req, res)=>{
    res.status(200).send('app is working fine')
})

app.use('/api/emp', emprouter)
app.use("/api/teamlead",Teamleadrouter)

DbCollection()

app.listen(process.env.PORT ,(req , res)=>{
    console.log('app is listen in the port ', process.env.PORT );
})