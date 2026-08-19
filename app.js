const sky = document.getElementById("sky");
const ctx = sky.getContext("2d");
const stars = [];
const meteors = [];

function resizeSky() {
  sky.width = window.innerWidth * devicePixelRatio;
  sky.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function createStars() {
  stars.length = 0;
  const count = Math.min(220, Math.floor((window.innerWidth * window.innerHeight) / 9000));
  for (let i = 0; i < count; i += 1) {
    stars.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random(),
      s: Math.random() * 0.02 + 0.005,
    });
  }
}

function spawnMeteor() {
  meteors.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight * 0.4,
    len: 90 + Math.random() * 70,
    speed: 6 + Math.random() * 5,
    life: 0,
  });
}

function drawSky() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    star.a += star.s;
    ctx.globalAlpha = 0.35 + Math.abs(Math.sin(star.a)) * 0.65;
    ctx.fillStyle = "#fff6e4";
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  for (let i = meteors.length - 1; i >= 0; i -= 1) {
    const m = meteors[i];
    m.x += m.speed;
    m.y += m.speed * 0.45;
    m.life += 1;
    const gradient = ctx.createLinearGradient(m.x, m.y, m.x - m.len, m.y - m.len * 0.45);
    gradient.addColorStop(0, "rgba(255,246,228,0.9)");
    gradient.addColorStop(1, "rgba(255,246,228,0)");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x - m.len, m.y - m.len * 0.45);
    ctx.stroke();
    if (m.life > 70 || m.x > window.innerWidth + 40) meteors.splice(i, 1);
  }

  requestAnimationFrame(drawSky);
}

window.addEventListener("resize", () => {
  resizeSky();
  createStars();
});

resizeSky();
createStars();
drawSky();
setInterval(() => {
  if (Math.random() < 0.45) spawnMeteor();
}, 2600);

const magpies = document.getElementById("magpies");
const summon = document.getElementById("summon-bridge");
const status = document.getElementById("bridge-status");

summon.addEventListener("click", () => {
  magpies.innerHTML = "";
  for (let i = 0; i < 12; i += 1) {
    const bird = document.createElement("span");
    bird.className = "magpie";
    bird.style.setProperty("--sx", `${Math.random() * 80 - 20}px`);
    bird.style.setProperty("--sy", `${180 + Math.random() * 50}px`);
    bird.style.setProperty("--ex", `${40 + i * 28}px`);
    bird.style.setProperty("--ey", `${88 + Math.sin(i) * 10}px`);
    bird.style.left = "0";
    bird.style.top = "0";
    bird.style.animationDelay = `${i * 0.08}s`;
    magpies.appendChild(bird);
  }
  document.body.classList.add("bridged");
  setTimeout(() => document.body.classList.add("reunited"), 900);
  status.textContent = "鹊桥已成，牛郎织女今夜相会。";
  summon.disabled = true;
  summon.textContent = "已相会";
});

const seedWishes = [
  { name: "织女", text: "愿人间有情人，不必等到一年一次。" },
  { name: "牛郎", text: "桥再窄，有你来，便够了。" },
  { name: "喜鹊", text: "我们年年搭桥，只为成全这一夜。" },
];

function loadWishes() {
  try {
    return JSON.parse(localStorage.getItem("qixi-wishes") || "null") || seedWishes;
  } catch {
    return seedWishes;
  }
}

function saveWishes(list) {
  localStorage.setItem("qixi-wishes", JSON.stringify(list.slice(0, 24)));
}

function renderWishes(list) {
  const wall = document.getElementById("wish-wall");
  wall.innerHTML = list
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.name)}</strong> · ${escapeHtml(item.text)}</li>`
    )
    .join("");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const wishes = loadWishes();
renderWishes(wishes);

document.getElementById("wish-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("wish-name").value.trim();
  const text = document.getElementById("wish-text").value.trim();
  if (!name || !text) return;
  wishes.unshift({ name, text });
  saveWishes(wishes);
  renderWishes(wishes);
  event.target.reset();
});

document.getElementById("letter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const to = document.getElementById("to-name").value.trim();
  const from = document.getElementById("from-name").value.trim();
  const message = document.getElementById("letter-body").value.trim();
  document.getElementById("card-to").textContent = `致 ${to}`;
  document.getElementById("card-message").textContent = message;
  document.getElementById("card-from").textContent = `—— ${from}`;
  document.getElementById("love-card").hidden = false;
});
