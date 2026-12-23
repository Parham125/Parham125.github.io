const eyes = document.querySelector(".eyes");
const look = (x, y) => {
  const box = eyes.getBoundingClientRect();
  const dx = x - box.x - box.width / 2, dy = y - box.y - box.height / 2, far = Math.hypot(dx, dy) || 1;
  eyes.style.transform = `translate(${dx / far * 6}px, ${dy / far * 5}px)`;
};
addEventListener("pointermove", e => look(e.clientX, e.clientY));
document.querySelectorAll(".screen a").forEach(link => link.addEventListener("focus", () => {
  const box = link.getBoundingClientRect();
  look(box.x + box.width / 2, box.y + box.height / 2);
}));
