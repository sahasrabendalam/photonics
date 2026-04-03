const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const wavelengthSlider = document.getElementById("wavelength");

let wavelength = 500;

// -----------------------------
// BACK BUTTON
// -----------------------------
function goBack() {
  window.location.href = "/?page=experiments";
}

// -----------------------------
// WAVELENGTH → RGB
// -----------------------------
function wavelengthToRGB(wl) {
  if (wl < 450) return [148, 0, 211];
  if (wl < 495) return [0, 0, 255];
  if (wl < 570) return [0, 255, 0];
  if (wl < 590) return [255, 255, 0];
  if (wl < 620) return [255, 127, 0];
  return [255, 0, 0];
}

// -----------------------------
// MAIN DRAW FUNCTION
// -----------------------------
function draw() {

  ctx.fillStyle = "#0a0a0a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const [r, g, b] = wavelengthToRGB(wavelength);

  // LEFT: PLANE WAVES
  ctx.strokeStyle = `rgb(${r},${g},${b})`;
  ctx.globalAlpha = 0.35;

  for (let x = 60; x < 350; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  ctx.globalAlpha = 1;

  // BARRIER + SLITS
  const slitX = 360;
  const centerY = canvas.height / 2;
  const slitGap = 70;

  ctx.fillStyle = "#dddddd";
  ctx.fillRect(slitX, 0, 10, canvas.height);

  const topY = centerY - slitGap / 2;
  const bottomY = centerY + slitGap / 2;

  ctx.fillStyle = "#0a0a0a";
  ctx.fillRect(slitX, topY, 10, 20);
  ctx.fillRect(slitX, bottomY, 10, 20);

  // DIFFRACTION WAVES
  ctx.strokeStyle = `rgb(${r},${g},${b})`;
  ctx.globalAlpha = 0.12;

  const sources = [
    { x: slitX + 5, y: topY + 10 },
    { x: slitX + 5, y: bottomY + 10 }
  ];

  sources.forEach(s => {
    for (let rad = 20; rad < 300; rad += 16) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
  });

  ctx.globalAlpha = 1;

  // -----------------------------
  // INTERFERENCE PATTERN (FIXED)
  // -----------------------------
  const screenX = 520;
  const maxFringes = 15;

  for (let y = 0; y < canvas.height; y++) {

    let yRel = y - centerY;
    let normY = yRel / (canvas.height / 2);

    let fringeCount = maxFringes * (380 / wavelength);

    let phase = normY * fringeCount * Math.PI;

    let interference = Math.pow(Math.cos(phase), 2);

    let envelope = Math.exp(-Math.pow(normY * 2, 2));

    let intensity = interference * envelope;

    ctx.fillStyle = `rgb(${r * intensity}, ${g * intensity}, ${b * intensity})`;

    ctx.fillRect(screenX, y, 260, 1);
  }

  // LABELS
  ctx.fillStyle = "#ffffff";
  ctx.font = "13px Arial";

  ctx.fillText("Incoming Plane Waves", 90, 20);
  ctx.fillText("Double Slit", 335, 20);
  ctx.fillText("Interference Pattern", 560, 20);
}

// -----------------------------
// EVENTS (OUTSIDE draw)
// -----------------------------
wavelengthSlider.addEventListener("input", (e) => {
  wavelength = parseInt(e.target.value);
  draw();
});

// INITIAL DRAW
draw();