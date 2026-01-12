import React, { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom';
import {socket} from "../sockets"

const Canvas = () => {
  const {id:board_id}=useParams();
  const Canvaref=useRef(null);
  const isDrawing=useRef(false);
 
  const pen = useRef(null);
  const tool=useRef("pen");
  const cursorPointer=useRef([]);
   const history=useRef([]);
   const Redo=useRef([]);

useEffect(()=>{
const canva=Canvaref.current;
     pen.current=canva.getContext("2d");

    //canva base 
    canva.width=window.innerWidth;
    canva.height=window.innerHeight;

    //setting pen 
    pen.current.lineWidth = 2;
    pen.current.lineCap = "round";
    pen.current.strokeStyle = "blue";

    

  },[]);

const mousePoint=(e)=>{
    const rect=Canvaref.current.getBoundingClientRect();
    return{
      x: e.clientX-rect.left,
      y:e.clientY-rect.top,
    };
  }; 

const startDrawing=(e)=>{
    isDrawing.current=true;
    cursorPointer.current=[];
    cursorPointer.current.push(mousePoint(e));
  };

const draw=(e)=>{
    if(!isDrawing.current) return 
//set current and last point 
    const currentPoint=mousePoint(e);
    const lastP=cursorPointer.current.at(-1);

//setting up tool 
    if(tool.current==="eraser"){
      pen.current.globalCompositeOperation="destination-out";
      pen.current.lineWidth=30;
    }
    if(tool.current==="pen"){
      pen.current.globalCompositeOperation="source-over";
      pen.current.lineWidth=2;
    }
// final draw
    pen.current.beginPath();
    pen.current.moveTo(lastP.x,lastP.y);
    pen.current.lineTo(currentPoint.x,currentPoint.y);
    pen.current.stroke();

    cursorPointer.current.push(currentPoint);
   };
const stopDrawing=()=>{
    isDrawing.current=false;

    const action=({
      type:tool.current,
      points:cursorPointer.current
    });

    history.current.push(action);
    Redo.current=[];
    console.log("history before undo redo",history.current)
    socket.emit("draw",{board_id,action});
   };
  
const redraw=()=>{
  pen.current.clearRect(0,0,Canvaref.current.width,Canvaref.current.height);
  console.log("History for reset :",history.current);
  if(history.current.length===0)return ;
  history.current.forEach((action)=>{
    
    if(action.type==="eraser"){
      pen.current.globalCompositeOperation="destination-out";
      pen.current.lineWidth=30;
    }
    if(action.type==="pen"){
      pen.current.globalCompositeOperation="source-over";
      pen.current.lineWidth=2;
    }
    pen.current.beginPath();
    action.points.forEach((p,i)=>{
      if(i===0) pen.current.moveTo(p.x,p.y);
      else pen.current.lineTo(p.x,p.y);
    })
    pen.current.stroke();
  }
)
};
const undo=(()=>{
  if(history.current.length===0) return 
  console.log("History",history.current)
  Redo.current.push(history.current.pop());
  console.log("History",history.current)
  console.log("Redo",Redo.current)
  socket.emit("undo",{board_id});
  redraw();
});
const redo=(()=>{
  if(Redo.current.length===0) return 
  console.log("Redo",Redo.current);
  history.current.push(Redo.current.pop());
  console.log("Redo",Redo.current)
  console.log("History",history.current)
  socket.emit("redo",{board_id});
  redraw();
});
const reset=(()=>{
  history.current.length=0;
  Redo.current.length=0;
  socket.emit("reset",{board_id});
  redraw();
});
   useEffect(()=>{
    //draw in sync
    socket.on("draw",({action})=>{
      console.log(action);
      console.log("received")
      history.current.push(action);
      redraw();
    })
    //undo in sync
  socket.on("undo",()=>{
    console.log("Undo command running")
    if(history.current.length===0) return 
    Redo.current.push(history.current.pop());
    redraw();
  })
  //redo in sync
  socket.on("redo",()=>{
    console.log("Redo command running")
    if(Redo.current.length===0) return 
    history.current.push(Redo.current.pop());
    redraw();
  })
  //reset in sync
  socket.on("reset",()=>{
    console.log("Reset command running")
    history.current.length=0;
    Redo.current.length=0;
    console.log(history.current);
    redraw();
  })
    return ()=>{
      socket.off("draw");
      socket.off("undo");
      socket.off("redo");
      socket.off("reset");
    }
  },[]);
  return (
  <div>
      <canvas
      ref={Canvaref}
      className="block"
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      // onMouseLeave={stopDrawing}
    />
    <div className='fixed top-4 left-4 flex gap-2 bg-white p-2 rounded shadow z-10' >
      <button onClick={()=>{tool.current="pen"}} >Pen</button>
      <button onClick={()=>{tool.current="eraser"}} >Eraser</button>
      <button onClick={()=>{undo()}} >Undo</button>
      <button onClick={()=>{redo()}} >Redo</button>
      <button onClick={()=>{reset()}} >Reset</button>

    </div>
    </div>
  )
}

export default Canvas
