const rooms = {};

exports.createRoom = (id)=>{
  rooms[id]={
    players:{},
    enemies:[],
    bullets:[],
    tick:0
  };
};

exports.getRoom = (id)=>rooms[id];
exports.rooms = rooms;