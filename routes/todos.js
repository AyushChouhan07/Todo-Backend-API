const express=require('express');
const router=express.Router();

//import controller
const {createtodo}=require("../controller/createtodo");
const {gettodo,gettodobyid}=require("../controller/gettodo");
const {updatetodobyid}=require("../controller/updatetodo");
const {deletetodobyid}=require("../controller/deletetodo");
// define api routes 
router.post('/createtodo', createtodo);
router.get('/gettodos',gettodo);
router.get('/gettodobyid/:id',gettodobyid);
router.put('/updatetodobyid/:id',updatetodobyid);
router.delete('/deletetodobyid/:id',deletetodobyid);
module.exports=router;