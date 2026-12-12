const Todo=require("../models/todo");

//define route hamdler 

const deletetodobyid = async(req,res) =>{
    try{
     console.log('inside deletetodo');
     const {id}=req.params;
     const deletetodobyid=await Todo.findByIdAndDelete(id);
     res.json({
        success:true,
        message:"deleted succesfully"
     })
    }
    catch(err){
               console.error(err);
       console.log(err);
       res.status(500).json({
            success:false,
       message:err.message
       });
    }
}

module.exports={deletetodobyid};
