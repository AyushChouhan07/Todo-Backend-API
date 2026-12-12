const todoroutes=require("./routes/todos");
const express=require('express');
const app=express();

require("dotenv").config();
const PORT=process.env.PORT || 4000;
app.use(express.json());

//import routesfor TODO API
//upper hai

//mounte the todo api routes
app.use("/api/v1",todoroutes);
// app.use("api/v1",todoroutes)
//start server
app.listen(PORT,()=>{
    console.log(`server started at ${PORT}`);
});

//connect to db
const dbconnect=require("./config/database");
dbconnect();

// default route
app.get("/",(req,res)=>{
    res.send('<h1>this is home page</h1>');
});