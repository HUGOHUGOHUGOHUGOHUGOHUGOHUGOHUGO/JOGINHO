import { setupInput, keys } from "./input.js";
import { draw } from "./renderer.js";

const ws = new WebSocket(
  (location.protocol === "https:" ? "wss://" : "ws://") + location.host
);

let id = null;

export let state = {
  players: {},
  enemies: [],
  bullets: []
};

setupInput();

window.join = function () {
  const room = document.getElementById("room").value;

  ws.send(JSON.stringify({
    type: "join",
    room: room || null
  }));
};

ws.onmessage = (e) => {
  const data = JSON.parse(e.data);

  if (data.type === "joined") {
    id = data.id;
  }

  if (data.type === "state") {
    state.players = data.players;
    state.enemies = data.enemies;
    state.bullets = data.bullets;
  }
};

setInterval(() => {
  ws.send(JSON.stringify({
    type: "input",
    up: keys["w"],
    down: keys["s"],
    left: keys["a"],
    right: keys["d"]
  }));
}, 33);

function loop() {
  draw(state, id);
  requestAnimationFrame(loop);
}
loop();