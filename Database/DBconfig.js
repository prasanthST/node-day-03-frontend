import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()

const DbCollection = async ()=>{

    try {
        const connection = await mongoose.connect(process.env.mongoDbConnectionString)
        console.log('Mongoose connected');
        return connection;  
    } catch (error) {
        console.log(error);
    }
}

export default DbCollection;