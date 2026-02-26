const mongoose=require('mongoose');
const dotenv=require('dotenv');
dotenv.config();
const dns = require("dns");
dns.setServers(["1.1.1.1"]);
const connectToDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');
    }catch(err){
        console.error('Error connecting to MongoDB',err);
    }
}

module.exports=connectToDB;
