
import * as THREE from "three";

// BASIS VAN DE 3D-WERELD
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb9ddd5);
scene.fog = new THREE.Fog(0xb9ddd5, 35, 100);

const camera = new THREE.PerspectiveCamera(
  55, window.innerWidth / window.innerHeight, 0.1, 150
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.getElementById("game").appendChild(renderer.domElement);

// LICHT
scene.add(new THREE.HemisphereLight(0xfff4dc, 0x66866d, 2));

const sun = new THREE.DirectionalLight(0xfff1d2, 2);
sun.position.set(-12, 20, 10);
sun.castShadow = true;
scene.add(sun);

// MATERIALEN
function material(color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 1 });
}

// EILAND
const island = new THREE.Mesh(
  new THREE.CylinderGeometry(38, 40, 2, 64),
  material(0x82b77c)
);
island.position.y = -1;
island.receiveShadow = true;
scene.add(island);

// STRAND
const beach = new THREE.Mesh(
  new THREE.CylinderGeometry(40.2, 40.4, 0.6, 64),
  material(0xe9d39e)
);
beach.position.y = -1.6;
scene.add(beach);

// ZEE
const sea = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  material(0x73c7c9)
);
sea.rotation.x = -Math.PI / 2;
sea.position.y = -2;
scene.add(sea);

// FUNCTIE OM OBJECTEN TE MAKEN
function addBox(parent, size, position, color) {
  const object = new THREE.Mesh(
    new THREE.BoxGeometry(...size),
    material(color)
  );
  object.position.set(...position);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

// BOMEN
function createTree(x, z) {
  const tree = new THREE.Group();

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.3, 1.8, 8),
    material(0x896344)
  );
  trunk.position.y = 0.9;
  trunk.castShadow = true;
  tree.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.SphereGeometry(1.25, 12, 10),
    material([0x4d9364, 0x68a96f, 0x79b879][
      Math.floor(Math.random() * 3)
    ])
  );
  leaves.position.y = 2.2;
  leaves.castShadow = true;
  tree.add(leaves);

  tree.position.set(x, 0, z);
  scene.add(tree);
}

// HUISJES
function createHouse(x, z, roofColor) {
  const house = new THREE.Group();

  addBox(house, [4, 2.7, 3.5], [0, 1.35, 0], 0xffe6c6);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.2, 2, 4),
    material(roofColor)
  );
  roof.position.y = 3.6;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  house.add(roof);

  addBox(house, [0.9, 1.6, 0.15], [0, 0.8, 1.8], 0x91694b);
  addBox(house, [0.8, 0.8, 0.15], [-1.2, 1.6, 1.8], 0x9bc7c3);
  addBox(house, [0.8, 0.8, 0.15], [1.2, 1.6, 1.8], 0x9bc7c3);

  house.position.set(x, 0, z);
  scene.add(house);
}

// BLOEMEN
function createFlower(x, z, color) {
  const flower = new THREE.Group();

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.05, 0.45, 6),
    material(0x4c8c53)
  );
  stem.position.y = 0.22;
  flower.add(stem);

  const bloom = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 7),
    material(color)
  );
  bloom.position.y = 0.5;
  flower.add(bloom);

  flower.position.set(x, 0, z);
  scene.add(flower);
}

// WERELD VULLEN
for (let i = 0; i < 38; i++) {
  const angle = Math.random() * Math.PI * 2;
  const radius = 13 + Math.random() * 24;
  createTree(Math.cos(angle) * radius, Math.sin(angle) * radius);
}

createHouse(-10, -8, 0xe6a77c);
createHouse(11, -9, 0x9bb7d5);
createHouse(13, 9, 0xc69bc1);

for (let i = 0; i < 30; i++) {
  const angle = Math.random() * Math.PI * 2;
  const radius = 5 + Math.random() * 28;
  createFlower(
    Math.cos(angle) * radius,
    Math.sin(angle) * radius,
    [0xf1a9ad, 0xf6d16e, 0xffffff][i % 3]
  );
}

// HET PERSONAGE
function createPlayer() {
  const player = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.45, 0.7, 4, 8),
    material(0x77b9a2)
  );
  body.position.y = 1.05;
  body.castShadow = true;
  player.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 16, 12),
    material(0xf0c7a5)
  );
  head.position.y = 2;
  head.castShadow = true;
  player.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
    material(0x684d3e)
  );
  hair.position.y = 2.2;
  player.add(hair);

  const eyes = material(0x34433d);
  for (const x of [-0.16, 0.16]) {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 8), eyes
    );
    eye.position.set(x, 2.02, 0.43);
    player.add(eye);
  }

  for (const x of [-0.22, 0.22]) {
    addBox(player, [0.24, 0.25, 0.35], [x, 0.15, 0.05], 0x6a594c);
  }

  player.position.set(0, 0, 4);
  scene.add(player);
  return player;
}

const player = createPlayer();

// DIEREN
const animalData = [
  { name: "Pippa", species: "Konijn", color: 0xf0d6ca, x: 7, z: 3, personality: "Vrolijk en nieuwsgierig" },
  { name: "Boris", species: "Beertje", color: 0xb98b69, x: -9, z: 5, personality: "Rustig en behulpzaam" },
  { name: "Mila", species: "Vos", color: 0xd98d56, x: 8, z: -13, personality: "Slim en avontuurlijk" },
  { name: "Ollie", species: "Pinguïn", color: 0x9bb7c8, x: -14, z: -13, personality: "Grappig en vriendelijk" },
  { name: "Luna", species: "Hertje", color: 0xc9a47b, x: 19, z: 2, personality: "Zacht en dromerig" },
  { name: "Timo", species: "Kikker", color: 0x8dbb75, x: -19, z: 15, personality: "Sportief en energiek" }
];

const animals = [];
const friendships = new Set();

function createAnimal(data) {
  const group = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 14, 12),
    material(data.color)
  );
  body.position.y = 0.8;
  body.castShadow = true;
  group.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 14, 12),
    material(data.color)
  );
  head.position.set(0, 1.55, 0.18);
  head.castShadow = true;
  group.add(head);

  const eyes = material(0x293d37);
  for (const x of [-0.16, 0.16]) {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 8),
      eyes
    );
    eye.position.set(x, 1.58, 0.59);
    group.add(eye);
  }

  if (data.species === "Konijn") {
    for (const x of [-0.2, 0.2]) {
      const ear = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 8, 8),
        material(data.color)
      );
      ear.scale.set(0.65, 2.5, 0.65);
      ear.position.set(x, 2.13, 0.12);
      group.add(ear);
    }
  }

  group.position.set(data.x, 0, data.z);
  scene.add(group);

  return { ...data, group };
}

animalData.forEach(data => animals.push(createAnimal(data)));

// NAAMPLAAT BOVEN HET PERSONAGE
function createNameLabel(title, subtitle) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgba(255,250,240,0.96)";
  ctx.beginPath();
  ctx.roundRect(8, 8, 496, 112, 25);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#426b55";
  ctx.font = "bold 34px Arial";
  ctx.fillText(title.slice(0, 30), 256, 52);

  ctx.fillStyle = "#809287";
  ctx.font = "24px Arial";
  ctx.fillText(subtitle.slice(0, 35), 256, 90);

  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true })
  );

  sprite.scale.set(3.4, 0.85, 1);
  sprite.position.y = 3.35;
  return sprite;
}

let musicTitle = "Mijn eilandradio";
let musicSubtitle = "Nog geen muziek gekozen";
const musicSprite = createNameLabel(musicTitle, musicSubtitle);
player.add(musicSprite);

// CAMERA EN BESTURING
let yaw = 0;
let zoom = 13;
let dragging = false;
let lastX = 0;

const keys = {};

window.addEventListener("keydown", event => {
  keys[event.key.toLowerCase()] = true;

  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
  }

  if (event.key.toLowerCase() === "e") {
    talkToAnimal();
  }
});

window.addEventListener("keyup", event => {
  keys[event.key.toLowerCase()] = false;
});

renderer.domElement.addEventListener("pointerdown", event => {
  dragging = true;
  lastX = event.clientX;
  renderer.domElement.setPointerCapture(event.pointerId);
});

renderer.domElement.addEventListener("pointerup", () => {
  dragging = false;
});

renderer.domElement.addEventListener("pointermove", event => {
  if (!dragging) return;
  yaw -= (event.clientX - lastX) * 0.006;
  lastX = event.clientX;
});

renderer.domElement.addEventListener("wheel", event => {
  zoom = THREE.MathUtils.clamp(zoom + event.deltaY * 0.01, 7, 22);
});

// DIEREN ONTMOETEN
let shells = 120;

function showMessage(text) {
  const message = document.getElementById("message");
  message.textContent = text;
  message.style.display = "block";

  clearTimeout(showMessage.timer);
  showMessage.timer = setTimeout(() => {
    message.style.display = "none";
  }, 3000);
}

function talkToAnimal() {
  let nearest = null;
  let distance = Infinity;

  for (const animal of animals) {
    const d = player.position.distanceTo(animal.group.position);
    if (d < distance) {
      distance = d;
      nearest = animal;
    }
  }

  if (!nearest || distance > 4.5) {
    showMessage("Er is geen dier dichtbij. Loop naar een dier en druk op E.");
    return;
  }

  const lines = [
    "Wat fijn dat je langskomt!",
    "Zullen we samen het eiland verkennen?",
    "Ik vind het hier zo gezellig!",
    "Heb jij de geheime bloemenplek al gevonden?"
  ];

  friendships.add(nearest.name);
  shells += 5;

  document.getElementById("shells").textContent = shells;
  document.getElementById("friends").textContent = friendships.size;

  const line = lines[Math.floor(Math.random() * lines.length)];
  showMessage(nearest.name + ": " + line + " Je krijgt 5 schelpen!");
}

// DIERENLIJST
function showAnimals() {
  const list = document.getElementById("animalList");
  list.innerHTML = "";

  animals.forEach(animal => {
    const entry = document.createElement("div");
    entry.className = "animal-entry";

    const status = friendships.has(animal.name)
      ? "Ontmoet"
      : "Nog niet ontmoet";

    entry.textContent =
      animal.name + " · " + animal.species +
      " · " + animal.personality + " · " + status;

    list.appendChild(entry);
  });

  document.getElementById("animalsPanel").classList.remove("hidden");
}

document.getElementById("animalsButton").onclick = showAnimals;

document.getElementById("helpButton").onclick = () => {
  document.getElementById("helpPanel").classList.remove("hidden");
};

document.querySelectorAll(".close").forEach(button => {
  button.onclick = () => {
    button.parentElement.classList.add("hidden");
  };
});

// MUZIEK KIEZEN
let audio = null;

document.getElementById("musicButton").onclick = () => {
  document.getElementById("musicFile").click();
};

document.getElementById("musicFile").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("audio/")) {
    showMessage("Kies een audiobestand.");
    return;
  }

  if (audio) {
    audio.pause();
    URL.revokeObjectURL(audio.src);
  }

  audio = new Audio(URL.createObjectURL(file));
  audio.loop = true;

  audio.play().then(() => {
    musicTitle = file.name.replace(/\.[^.]+$/, "");
    musicSubtitle = "Speelt op jouw eiland";

    player.remove(musicSprite);
    const newLabel = createNameLabel(musicTitle, musicSubtitle);
    player.add(newLabel);

    const label = document.getElementById("musicLabel");
    document.getElementById("musicTitle").textContent = musicTitle;
    document.getElementById("musicArtist").textContent = musicSubtitle;
    label.style.display = "block";

    showMessage("Je eilandmuziek speelt!");
  }).catch(() => {
    showMessage("De muziek kon niet worden afgespeeld.");
  });
});

// STARTSCHERM
document.getElementById("startButton").onclick = () => {
  const name =
    document.getElementById("playerName").value.trim() || "Eilandbewoner";

  document.getElementById("startScreen").style.display = "none";

  // Naam boven het personage
  player.remove(musicSprite);
  player.add(createNameLabel(name, "Mijn eiland"));

  showMessage("Welkom op jouw eiland, " + name + "!");
};

// 3D-ANIMATIE
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.04);

  const forward =
    (keys.w || keys.arrowup ? 1 : 0) -
    (keys.s || keys.arrowdown ? 1 : 0);

  const side =
    (keys.d || keys.arrowright ? 1 : 0) -
    (keys.a || keys.arrowleft ? 1 : 0);

  if (forward || side) {
    const length = Math.hypot(forward, side);
    const f = forward / length;
    const s = side / length;

    const dx = (Math.sin(yaw) * f + Math.cos(yaw) * s) * 6 * dt;
    const dz = (Math.cos(yaw) * f - Math.sin(yaw) * s) * 6 * dt;

    player.position.x = THREE.MathUtils.clamp(
      player.position.x + dx, -35, 35
    );
    player.position.z = THREE.MathUtils.clamp(
      player.position.z + dz, -35, 35
    );

    player.rotation.y = Math.atan2(dx, dz);
  }

  // CAMERA VOLGT HET PERSONAGE
  const cameraTarget = new THREE.Vector3(
    player.position.x - Math.sin(yaw) * zoom,
    zoom * 0.62,
    player.position.z - Math.cos(yaw) * zoom
  );

  camera.position.lerp(cameraTarget, 0.09);
  camera.lookAt(
    player.position.x,
    1.2,
    player.position.z
  );

  // KLEINE BEWEGING BIJ DE DIEREN
  animals.forEach((animal, index) => {
    animal.group.rotation.y =
      Math.sin(clock.elapsedTime * 0.7 + index) * 0.12;
  });

  renderer.render(scene, camera);
}

animate();

// SCHERMGROOTTE AANPASSEN
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
