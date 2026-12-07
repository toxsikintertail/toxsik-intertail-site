// JavaScript Canvas анімація для Toxsik Intertail
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("studioCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const palette = ["#00FF88", "#E63946", "#FFD700"];
  const particles = Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 3 + Math.random() * 4,
    dx: (Math.random() - 0.5) * 2.2,
    dy: (Math.random() - 0.5) * 2.2,
    color: palette[i % palette.length]
  }));

  let angle = 0;

  function animate() {
    ctx.fillStyle = "rgba(10, 10, 10, 0.28)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < p.r || p.x > canvas.width - p.r) p.dx *= -1;
      if (p.y < p.r || p.y > canvas.height - p.r) p.dy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(angle);
    ctx.strokeStyle = "#00FF88";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-26, -26, 52, 52);
    ctx.restore();

    angle += 0.025;
    requestAnimationFrame(animate);
  }

  animate();
});
