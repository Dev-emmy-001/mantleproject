gsap.registerPlugin(ScrollTrigger);

// Fade animation
gsap.utils.toArray(".fade").forEach(el => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
      trigger: el,
      start: "top 80%"
    }
  });
});

// Counter
let counter = document.querySelector(".counter");
if (counter) {
  let obj = { val: 0 };

  gsap.to(obj, {
    val: 755,
    duration: 2,
    scrollTrigger: {
      trigger: counter,
      start: "top 80%"
    },
    onUpdate: () => {
      counter.innerHTML = "$0 → $" + Math.floor(obj.val) + "M";
    }
  });
}

// Progress bar
gsap.to(".progress", {
  width: "100%",
  scrollTrigger: {
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",
    scrub: true
  }
});

// ===== BACKGROUND NETWORK =====
const canvas = document.getElementById("networkCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];
for (let i = 0; i < 120; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.2,
    vy: (Math.random() - 0.5) * 0.2
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#00D1FF";
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
  });

  requestAnimationFrame(draw);
}
draw();

// ===== FLYWHEEL ORBIT =====
const orbitNodes = document.querySelectorAll("#orbit .node");
let angle = 0;
const radius = 130;

function animateOrbit() {
  angle += 0.01;

  orbitNodes.forEach((node, i) => {
    const a = angle + (i * (Math.PI * 2 / orbitNodes.length));
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;

    node.style.left = `calc(50% + ${x}px)`;
    node.style.top = `calc(50% + ${y}px)`;
    node.style.transform = "translate(-50%, -50%)";
  });

  requestAnimationFrame(animateOrbit);
}

animateOrbit();

gsap.from(".contact-card", {
  opacity: 4,
  y: 40,
  duration: 1,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".contact-links",
    start: "top 80%"
  }
});
