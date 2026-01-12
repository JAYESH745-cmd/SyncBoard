const express =require("express");
const boardRouter=express.Router();
const {generateRoom}=require("../controllers/board")

boardRouter.post("/create",generateRoom);


module.exports=boardRouter;