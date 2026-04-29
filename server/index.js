const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const {createRoom, getRoom, rooms} = require("./rooms");
const {updateRoom} = require("./game");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({server});

app.use(express.static("public"));

const clients = new Map();

wss.on("connection",(ws)=>{
  const client={room:null,id:null};
  clients.set(ws,client);

  ws.on("message",(msg)=>{
    const data = JSON.parse(msg);

    if(data.type==="join"){
      const roomId = data.room || Math.random().toString(36).substr(2,5);

      if(!rooms[roomId]) createRoom(roomId);

      const room = getRoom(roomId);
      const id = Math.random().toString(36).substr(2,9);

      room.players[id]={x:200,y:200,speed:3};

      client.room=roomId;
      client.id=id;

      ws.send(JSON.stringify({type:"joined",id}));
    }

    if(data.type==="input"){
      const c=clients.get(ws);
      if(!c.room) return;

      const p = getRoom(c.room).players[c.id];
      if(!p) return;

      p.up=data.up;
      p.down=data.down;
      p.left=data.left;
      p.right=data.right;
    }
  });
});

// loop separado
setInterval(()=>{
  for(const id in rooms){
    updateRoom(rooms[id]);
  }
},1000/30);

server.listen(3000);