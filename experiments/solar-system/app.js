const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

let running = false;
let time = 0;

// Sun (center)
const sun = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  radius: 12
};

// Planets data (semi-major axis + speed)
const planets = [
  { name: "Mercury", a: 60, b: 50, speed: 0.04, color: "gray", orbitColor: "white" },
  { name: "Venus",   a: 90, b: 80, speed: 0.03, color: "orange", orbitColor: "yellow" },
  { name: "Earth",   a: 120, b: 110, speed: 0.025, color: "blue", orbitColor: "cyan" },
  { name: "Mars",    a: 150, b: 135, speed: 0.02, color: "red", orbitColor: "orange" },
  { name: "Jupiter", a: 200, b: 180, speed: 0.015, color: "brown", orbitColor: "gold" },
  { name: "Saturn",  a: 240, b: 220, speed: 0.012, color: "gold", orbitColor: "lightyellow" },
  { name: "Uranus",  a: 280, b: 260, speed: 0.01, color: "lightblue", orbitColor: "lightblue" },
  { name: "Neptune", a: 320, b: 300, speed: 0.008, color: "purple", orbitColor: "violet" }
];

// Draw orbit ellipse
function drawOrbit(a, b, color) {
  ctx.beginPath();
  ctx.ellipse(sun.x, sun.y, a, b, 0, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw Sun
  ctx.beginPath();
  ctx.arc(sun.x, sun.y, sun.radius, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();

  // Draw planets
  planets.forEach((planet, index) => {
    drawOrbit(planet.a, planet.b, planet.orbitColor);

    // Kepler-style motion (faster near sun simulated slightly)
    let angle = time * planet.speed;

    // Elliptical position
    let x = sun.x + planet.a * Math.cos(angle);
    let y = sun.y + planet.b * Math.sin(angle);

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = planet.color;
    ctx.fill();
  });
}

// Animation loop
function animate() {
  if (running) {
    time += 1;
    draw();
    requestAnimationFrame(animate);
  }
}

// Start button
function startSimulation() {
  if (!running) {
    running = true;
    animate();
  }
}

// INITIAL DRAW
draw();