const pool = [
  { name:"Vida +20", apply:p=>{p.maxHp+=20;p.hp+=20;} },
  { name:"Velocidade", apply:p=>p.speed+=0.5 },
  { name:"Dano", apply:p=>p.damage+=1 }
];

exports.getUpgrades = () =>
  [...pool].sort(()=>Math.random()-0.5).slice(0,3);