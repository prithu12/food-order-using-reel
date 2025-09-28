const express=require('express');
const cookieParser=require('cookie-parser');
const authRoutes=require('./routes/auth.routes');
const app=express();
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',authRoutes);
app.use('/api/food',require('./routes/food.routes'));
app.get('/',(req,res)=>{
    res.send("hello world");
});

module.exports=app;
