const mongoose=require('mongoose');
function connectDB(){
    mongoose.connect(process.env.MONGO_URL).then(()=>{
        console.log("DB connected");
    }).catch((err)=>{
        console.log("DB connection error",err);
    });
}
module.exports=connectDB;