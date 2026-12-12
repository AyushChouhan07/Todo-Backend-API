//import the model
const Todo=require("../models/todo");

// define route handler

const gettodo=async(req,res)=>{
    try{
      console.log("inside gettodo");
      //fetch all todo item from ddatabase 
      const fetchtodos=await Todo.find({});
      res.status(200).json({
        success:true,
        data:fetchtodos,
        message:"entire todo data fetched"
      });
    }
    catch(err){
       console.error(err);
       console.log(err);
       res.status(500).json({
            success:false,
       message:"internal error occur"
       });
    }
};

//gettodo by id
const gettodobyid=async(req,res)=>{
  try{
         console.log("inside gettodo by id");
         const getid=req.params.id;
         const fetchbyid=await Todo.findById(getid);
         //{} ke andr bhi karsakte hai lekin single me bus (le sakte hai by variable) 
         if(!fetchbyid){
          console.log('error a gya ');
         return res.status(404).json({
            success:false,
           message:"no data found by given id"
          })
         }
          res.status(200).json({
        success:true,
        data:fetchbyid,
        message: `Todo data by ${getid} fetched`
      });
  }
  catch(err){
    console.error(err);
       console.log(err);
       res.status(500).json({
            success:false,
       message:"internal error occur"
       });

  }
};
module.exports={gettodo,gettodobyid};