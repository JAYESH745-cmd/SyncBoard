module.exports=(io)=>{
    io.on("connection",(socket)=>{
        console.log("Connection established",socket.id);

        socket.on("create-room",(board_id)=>{
            console.log("User created");
            socket.join(board_id);
        })
        socket.on("join-room", (board_id, callback) => {
            const room = io.sockets.adapter.rooms.get(board_id);
            if (!room ) {
                const res={ success: false, message: "Room not found" };
                callback(res);
                return;
            }
            console.log("User joined");
            socket.join(board_id);
            res={success: true }
            callback(res);
            });
        socket.on("draw",({board_id,action})=>{
            console.log("sent");
            console.log(board_id,action);
            socket.to(board_id).emit("draw",{action});
        })
        socket.on("undo",({board_id})=>{
            console.log("undo");
            socket.to(board_id).emit("undo");
        });
        socket.on("redo",({board_id})=>{
            console.log("redo");
            socket.to(board_id).emit("redo");
        });
        socket.on("reset",({board_id})=>{
            console.log("reset");
            socket.to(board_id).emit("reset");
        });
   
    }
    )
}