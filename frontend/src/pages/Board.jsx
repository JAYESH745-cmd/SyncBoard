import React, { useContext,useState } from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios';
import { Appcontext } from '../context/Appcontext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {socket} from '../sockets'
// import { useEffect } from 'react';

const Board = () => {
  const {backendURL}=useContext(Appcontext);
  const navigate=useNavigate();
  const [board_id,setId]=useState('');

 
  const handlecreate=async (e)=>{
    e.preventDefault();

    try {
      const {data}=await axios.post(backendURL+"/board/create",{})
      if(data.status){
        const room =data.Room_id;
        socket.emit("create-room",room);
        navigate(`/board/${room}`);
        toast.success("Room created Successfully")
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went Wrong!");
    }
  }

  const handlejoin = () => {
    console.log("clicked");
    if (!board_id) {
      toast.error("Enter Board ID");
      console.log("1");
      return;
    }

    if (!socket.connected) {
      toast.error("Socket not connected");
      console.log("2");
      return;
    }

    socket.emit("join-room", board_id, (res) => {
      console.log("3");
      if (!res.success) {
        toast.error(res.message);
         console.log(res.message);
        return;
      }

      toast.success("Entered Room");
      navigate(`/board/${board_id}`);
    });
  };


  

  return (
    <>
    <Navbar/>
    <section className="min-h-[70vh] flex flex-col items-center justify-center">
  <h1 className="text-5xl font-dancing font-bold mb-10">
    Start a Board
  </h1>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl w-full px-6 ml-12">

    {/* Create Room */}
    <div className="w-72 bg-yellow-100 p-6 rounded-lg shadow-md
                    rotate-[-2deg] text-center">
      <h2 className="text-3xl font-kalam  font-bold mb-2">Create Room</h2>
      <p className="text-slate-600 font-caveat text-2xl mb-6">
        Start a new collaborative whiteboard
      </p>
      <button onClick={handlecreate} className="px-6 py-3 bg-indigo-600 font-kalam font-bold text-2xl text-white rounded-lg">
        Create & Start
      </button>
    </div>

    {/* Join Room */}
    <div className="w-72 bg-blue-100 p-7 rounded-lg shadow-md
                    rotate-[2deg] text-center">
      <h2 className="text-3xl font-kalam font-bold mb-2">Join Room</h2>
      <p className="text-slate-600 font-caveat text-2xl mb-6">
        Enter an existing board ID
      </p>
      <input
        type="text"
        placeholder="Board ID"
        value={board_id}
        onChange={(e)=>{setId(e.target.value)}}
        className="w-full px-4 py-2 border rounded-lg mb-4"
      />
      <button onClick={handlejoin} className="px-6 py-3 bg-indigo-600 font-kalam font-bold text-xl text-white rounded-lg w-90">
        Join Board
      </button>
    </div>
 
  </div>
</section>
</>

  )
}

export default Board
