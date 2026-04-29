const c = document.getElementById("c");
const ctx = c.getContext("2d");

function resize() {
  c.width = window.innerWidth;
  c.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

export function draw(state, myId) {
  ctx.clearRect(0, 0, c.width, c.height);

  // bullets
  state.bullets.forEach(b => {
    ctx.fillStyle = "yellow";
    ctx.fillRect(b.x, b.y, 4, 4);
  });

  // enemies
  state.enemies.forEach(e => {
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // players
  for (let id in state.players) {
    const p = state.players[id];

    ctx.fillStyle = id === myId ? "cyan" : "lime";
    ctx.fillRect(p.x - 10, p.y - 10, 20, 20);
  }
}