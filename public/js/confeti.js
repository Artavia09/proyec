function launchConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = "block";

  const pieces = [];
  for (let i=0; i<100; i++) {
  pieces.push({
  x: Math.random()*canvas.width,
  y: Math.random()*canvas.height - canvas.height,
  w: 10,
  h: 20,
  color: `hsl(${Math.random()*360},100%,50%)`,
  speed: Math.random()*3+2
});
}
;7 
  let animationFrame;
  function update() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  pieces.forEach(p => {
  p.y += p.speed;
  ctx.fillStyle = p.color;
  ctx.fillRect(p.x, p.y, p.w, p.h);
  if (p.y > canvas.height) p.y = -20;
});
  animationFrame = requestAnimationFrame(update);
}
  update();
  setTimeout(() => {
  cancelAnimationFrame(animationFrame);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  canvas.style.display = "none"; // ocultar otra vez
}, 5000);
}
