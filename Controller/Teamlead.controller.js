import Teamleads from "../Models/Teamlead.schema.js";
import Employees  from "../Models/Employee.schema.js";

//create Teamlead
export const createTeamLead = async(req , res)=>{
   try {
    const teamlead = new Teamleads(req.body )
    await teamlead.save()
    res.status(200).json({message:"Teamlead Created" , data:teamlead})
    
   } catch (error) {
    console.log(error);   
   }
}
//GetTlById

export const getallTl = async(req, res)=>{
    try {
        const getTl = await Teamleads.find()
        res.status(200).json({message:"Fetched all TeamLeads" , data:getTl})
        
    } catch (error) {
        console.log(error);
        
    }
}
//assignedEmpforMentor 
export const getAssignedEmp = async (req, res)=>{
   
    try {
        const tlId = req.params.id
        // console.log(tlId);
        const teamlead = await Teamleads.findById(tlId).populate('empId')
        // console.log(teamlead);        
        res.status(200).json({Teamlead:teamlead.firstName , Employee:teamlead.empId.map((item)=>item.firstName)})
    } catch (error) {
        console.log(error);
        
    }
}