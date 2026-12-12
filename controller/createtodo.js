const Todo=require("../models/todo");

//define route hamdler 

const createtodo = async(req,res) =>{
    try{
        // fetch data
        console.log("inside create todo");
        const{tittle,description}=req.body;
         // save data to db
         const saveTodo=await Todo.create({tittle,description});
         //send res to client
         res.status(200).json({
            success:true,
            data:saveTodo,
            message:"entry created successfully"
         }
        );
    }
   catch(error){
    console.error(error);
    console.log(error);

    res.status(500).json({
        success: false,
        data:"internal server error",
        message: error.message
    });
}
};
  module.exports={createtodo};
//   {} for obj export so import me bhi {} lagan
