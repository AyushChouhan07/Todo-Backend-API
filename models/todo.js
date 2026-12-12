 const mongoose=require('mongoose');

 const todoschema=new mongoose.Schema(
     {
        tittle:{
            type:String,
            required:true,
            maxLength:50,
        },
         description:{
            type:String,
            required:true,
            maxLength:50,
        },
         CreatedAt:{
            type:Date,
            required:true,
            default:Date.now,
        }, 
        UpdatedAt:{
            type:Date,
            required:true,
           default:Date.now,
        }
     }
    );

    module.exports=mongoose.model("TODO",todoschema);
    // require file name se hota hai 