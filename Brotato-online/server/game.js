const {dist, clamp, rand} = require("./utils");

exports.updateRoom = (room)=>{

  room.tick++;

  // spawn inimigo
  if(room.tick%40===0){
    room.enemies.push({
      x:rand(0,960),
      y:rand(0,540),
      r:12,
      hp:3,
      speed:1
    });
  }

  // players
  for(const id in room.players){
    const p=room.players[id];

    let vx=(p.right-p.left), vy=(p.down-p.up);
    let len=Math.hypot(vx,vy)||1;

    p.x=clamp(p.x+vx/len*p.speed,0,960);
    p.y=clamp(p.y+vy/len*p.speed,0,540);
  }
};