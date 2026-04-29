export const keys = {};

export function setupInput() {
  document.addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;
  });

  document.addEventListener("keyup", e => {
    keys[e.key.toLowerCase()] = false;
  });

  // TOUCH (mobile)
  let touch = null;

  document.addEventListener("touchstart", e => {
    touch = e.touches[0];
  });

  document.addEventListener("touchmove", e => {
    if (!touch) return;

    const t = e.touches[0];

    const dx = t.clientX - touch.clientX;
    const dy = t.clientY - touch.clientY;

    keys["w"] = dy < -10;
    keys["s"] = dy > 10;
    keys["a"] = dx < -10;
    keys["d"] = dx > 10;
  });

  document.addEventListener("touchend", () => {
    touch = null;
    keys["w"] = keys["a"] = keys["s"] = keys["d"] = false;
  });
}