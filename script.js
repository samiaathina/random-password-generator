// ---------- CHARACTER SETS ----------
const CHARSETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}~?",
};
 

const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");
const checks = {
  upper: document.getElementById("optUpper"),
  lower: document.getElementById("optLower"),
  numbers: document.getElementById("optNumbers"),
  symbols: document.getElementById("optSymbols"),
};
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const passwordText = document.getElementById("passwordText");
const ticket = document.getElementById("ticket");
const toast = document.getElementById("toast");
const errorMsg = document.getElementById("errorMsg");
const strengthFill = document.getElementById("strengthFill");
const strengthLabel = document.getElementById("strengthLabel");
 

Object.values(checks).forEach((box) => {
  syncPillClass(box);
  box.addEventListener("change", () => syncPillClass(box));
});
function syncPillClass(box) {
  box.closest(".toggle-pill").classList.toggle("active", box.checked);
}
 

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

function randomInt(max) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}
 
function randomChar(str) {
  return str[randomInt(str.length)];
}
 
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
 

generateBtn.addEventListener("click", () => {
  const activeSets = Object.keys(checks).filter((key) => checks[key].checked);
 
  if (activeSets.length === 0) {
    errorMsg.hidden = false;
    return;
  }
  errorMsg.hidden = true;
 
  const length = parseInt(lengthSlider.value, 10);
  const pool = activeSets.map((key) => CHARSETS[key]).join("");
 

  let passwordChars = activeSets.map((key) => randomChar(CHARSETS[key]));

  while (passwordChars.length < length) {
    passwordChars.push(randomChar(pool));
  }
 
  passwordChars = shuffle(passwordChars).slice(0, length);
  const password = passwordChars.join("");
 
  passwordText.textContent = password;
  updateStrength(password, activeSets.length);
  bounceTicket();
});
 

function updateStrength(password, varietyCount) {
  const length = password.length;
  
  let score = 0;
  if (length >= 8) score++;
  if (length >= 12) score++;
  if (length >= 16) score++;
  score += varietyCount - 1; 
 
  const levels = [
    { min: 0, label: "😬 Weak", color: "#e63965", pct: 20 },
    { min: 2, label: "🙂 Okay", color: "#ffd93d", pct: 45 },
    { min: 4, label: "💪 Strong", color: "#23e5db", pct: 70 },
    { min: 6, label: "🚀 Very strong", color: "#b4ff39", pct: 100 },
  ];
  const level = [...levels].reverse().find((l) => score >= l.min);
 
  strengthFill.style.width = `${level.pct}%`;
  strengthFill.style.background = level.color;
  strengthLabel.textContent = level.label;
}
 

copyBtn.addEventListener("click", async () => {
  const text = passwordText.textContent;
  if (!text || text === "Click Generate!") return;
 
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  }
 
  showToast();
  burstConfetti(copyBtn);
});
 
function showToast() {
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 1600);
}
 

function bounceTicket() {
  ticket.style.transform = "scale(1.03)";
  setTimeout(() => (ticket.style.transform = "scale(1)"), 150);
}
 
const CONFETTI_COLORS = ["#ff5da2", "#7c4dff", "#23e5db", "#ffd93d", "#b4ff39"];
 
function burstConfetti(originEl) {
  const rect = originEl.getBoundingClientRect();
  for (let i = 0; i < 16; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    const angle = Math.random() * Math.PI * 2;
    const distance = 40 + Math.random() * 40;
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    piece.style.setProperty("--rot", `${Math.random() * 360}deg`);
    piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.left = `${rect.left + rect.width / 2}px`;
    piece.style.top = `${rect.top + rect.height / 2}px`;
    piece.style.position = "fixed";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 700);
  }
}
 

document.getElementById("infoBtn").addEventListener("click", () => {
  document.getElementById("infoPanel").hidden = false;
});
document.getElementById("closeInfoBtn").addEventListener("click", () => {
  document.getElementById("infoPanel").hidden = true;
});
 
generateBtn.click();