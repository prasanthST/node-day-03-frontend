import mongoose from "mongoose";

const teamLeadSchema = mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    empId:[{
        type:mongoose.Schema.ObjectId,
        ref:"Employees"
    }]
})
const Teamleads = mongoose.model('Teamleads', teamLeadSchema)

export default Teamleads