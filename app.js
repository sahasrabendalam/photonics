console.log("JS LOADED");

// Show experiments
document.getElementById("btn").onclick = function () {
  document.getElementById("home").style.display = "none";
  document.getElementById("experiments").style.display = "block";
};

// Go back
function goHome() {
  document.getElementById("experiments").style.display = "none";
  document.getElementById("home").style.display = "block";
}

// Open experiment (for now just test)
function openExperiment() {
  alert("Open Double Slit Simulation here");
  window.location.href = "/experiments/double-slit/index.html";
}

function openSolarSystem() {
  alert("Open Keplers Law Solar System");
  window.location.href = "/experiments/solar-system/index.html";
}

function openMindMap() {
  alert("Open Particle Physics");
  window.location.href = "/experiments/mind-map/index.html";
}

window.onload = function () {
  const params = new URLSearchParams(window.location.search);

  if (params.get("page") === "experiments") {
    document.getElementById("home").style.display = "none";
    document.getElementById("experiments").style.display = "block";
  }
};