function showMindMap() {
  document.getElementById('home').classList.add('hidden');
  document.getElementById('mindmap').classList.remove('hidden');

  setTimeout(drawLines, 100); // wait for layout
}

function goHome() {
  document.getElementById('mindmap').classList.add('hidden');
  document.getElementById('home').classList.remove('hidden');
}

function showPage(type) {
  const content = document.getElementById('content');
  document.getElementById('mindmap').classList.add('hidden');

  if (type === 'hadrons') {
  content.innerHTML = `
    <h2>Hadrons</h2>
    <button onclick="back()">Back</button>

    <h3>Mesons</h3>
    <p>
      Mesons have a quark and antiquark pair. Examples include
      pions and kaons.
    </p>

    <h3>Baryons</h3>
    <p>
      Baryons have three quarks. Examples include protons and neutrons:
    </p>
    <ul>
      <li><strong>Proton:</strong> 2 up quarks and 1 down quark → charge +1</li>
      <li><strong>Neutron:</strong> 1 up quark and 2 down quarks → charge 0</li>
    </ul>

    <h3>Discovery of Hadrons</h3>
    <p>
      In the 1940s and 50s, scientists studied cosmic rays (high-energy
      particles from space). When these rays collided with matter, they
      produced new heavy particles called hadrons.
    </p>
    <p>
      Scientists classified them into mesons and baryons based on mass.
    </p>

    <h3>Discovery of Proton and Neutron</h3>
    <p>
      <strong>Proton (1917):</strong> Ernest Rutherford discovered the proton
      by bombarding nitrogen gas with alpha particles.
    </p>
    <p>
      <strong>Neutron (1932):</strong> James Chadwick discovered the neutron,
      a neutral counterpart to the proton.
    </p>
  `;
}


  content.classList.remove('hidden');
}

function back() {
  document.getElementById('content').classList.add('hidden');
  document.getElementById('mindmap').classList.remove('hidden');
  setTimeout(drawLines, 100);
}

// 🔥 Dynamic line drawing
function connect(id1, id2) {
  const svg = document.getElementById("lines");
  const el1 = document.getElementById(id1);
  const el2 = document.getElementById(id2);

  const r1 = el1.getBoundingClientRect();
  const r2 = el2.getBoundingClientRect();
  const svgRect = svg.getBoundingClientRect();

  const x1 = r1.left + r1.width / 2 - svgRect.left;
  const y1 = r1.top + r1.height / 2 - svgRect.top;

  const x2 = r2.left + r2.width / 2 - svgRect.left;
  const y2 = r2.top + r2.height / 2 - svgRect.top;

  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", x1);
  line.setAttribute("y1", y1);
  line.setAttribute("x2", x2);
  line.setAttribute("y2", y2);
  line.setAttribute("stroke", "black");
  line.setAttribute("stroke-width", "2");
  line.setAttribute("marker-end", "url(#arrow)");

  svg.appendChild(line);
}

function drawLines() {
  const svg = document.getElementById("lines");
  svg.innerHTML = ""; // clear old lines

  connect("particles", "hadrons");
  connect("particles", "leptons");

  connect("hadrons", "baryons");
  connect("hadrons", "mesons");

  connect("leptons", "electrons");
  connect("leptons", "muons");
  connect("leptons", "tau");
  connect("leptons", "neutrinos");
}