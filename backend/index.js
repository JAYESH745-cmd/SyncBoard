const express=require("express");
const app=express();
const cors=require("cors")
const http=require("http");
const boardRouter =require("./routes/boardRouter");
const {Server}=require("socket.io");

//creating server 
const ser=http.createServer(app);
//middlewares
app.use(cors({
  origin: ["http://localhost:5173","http://localhost:5174"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "atoken","utoken"],
}));

app.use(express.json());
app.use("/board",boardRouter)

//applying io
const io=new Server(ser,{
  cors:{origin:["http://localhost:5173"]}
});

require("./sockets/connect")(io);
ser.listen(8000,()=>{
    console.log("Server Running at port 8000");
})