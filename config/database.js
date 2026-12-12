// const mongoose=require('mongoose');

// const dbConnect=()=>{
//     mongoose.connect(process.env.DATABASE_URL,{
//         useNewUrlParser:true,
//         useUnifiedTopology:true,
//     })
//     .then(()=> console.log("DB ka connection is done"))
//     .catch((error)=>{
//         console.log("issue a gya ");
//     console.log(error.message);
//         process.exit(1);
//         });
// }
// module.export=dbConnect;

const mongoose = require('mongoose');

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("DB connected");
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
};

module.exports = dbConnect;