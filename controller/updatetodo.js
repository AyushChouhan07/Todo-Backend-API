//import the model
const Todo=require("../models/todo");

// define route handler

const updatetodobyid=async(req,res)=>{
    try{
        console.log('inside updatetodobyid');
        const {id}=req.params;
        const {tittle,description}=req.body;
        const updatetodobyid=await Todo.findByIdAndUpdate({_id:id},
            {tittle,description,UpdatedAt:Date.now()}
        )
         res.status(200).json({
        success:true,
        data:updatetodobyid,
        message: `Todo data udated `
      });
    }
    catch(err){
           console.error(err);
       console.log(err);
       res.status(500).json({
            success:false,
       message:err.message
       });
    }
};

module.exports={updatetodobyid};