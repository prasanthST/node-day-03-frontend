import Employees from "../Models/Employee.schema.js";

//createEmp
export const createEmp = async (req, res)=>{
    try {
        const employee = new Employees(req.body)
        await employee.save(
        res.status(200).json({message:"New Employee Created", data:employee})
    ) 
    } catch (error) {
        console.log(error);    
    }
}
//getallemp
 export const getAllEmp = async (req,res)=>{
    try {
        const allemp = await Employees.find()
        res.status(200).json({message:"fetched All employes" , data:allemp })
        
    } catch (error) {
        console.log(error);
        
    }
 }
//getEmpById
 export const getEmpById = async (req, res)=>{
    try {
        const empId = req.params.id  
        const employee = await Employees.findById(empId)
        if(!employee){
            return res.status(404).json({message:"Emp Not Found"})
        }
        res.status(200).json({message:"Emp fetched successfully", data:employee})
    } catch (error) {
        console.log(error);  
    }
 }
 //Editemp
 
 export const editemp = async (req , res)=>{
    try {
        const empId = req.params.id ;
        const {firstName , lastName , email , Position} = req.body
        
        const updateEmp = await Employees.updateOne({_id : empId},{firstName , lastName , email , Position})

        if( updateEmp.matchedCount == 0 ){
             return res.status(400).json({error:"Emp not Found"})
        }     
        const employee = await Employees.find()
        res.status(500).json(employee)

    } catch (error) {
        res.status(500).json({error:"error in update employee"})
    }
 }


 //delemp
 export const deleteemp = async (req , res)=>{
    try {
        const empId = req.params.id
        const delEmployee = await Employees.findByIdAndDelete(empId)  
        if(!delEmployee){
            return res.status(404).json({message:"Emp Not Found"})
 
        }  
        res.status(200).json({message:"Emp Was Deleted", data:delEmployee})    
    } catch (error) {
        console.log(error);
         res.status(500).json({message: "Server error", error: error.message})
    }
 } 