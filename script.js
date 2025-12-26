// Elements
const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");

const upper = document.getElementById("uppercase");
const lower = document.getElementById("lowercase");
const nums = document.getElementById("numbers");
const syms = document.getElementById("symbols");

const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");

const bar = document.querySelector(".strength-bar");
const label = document.getElementById("strength-label");

// Characters
const U = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const L = "abcdefghijklmnopqrstuvwxyz";
const N = "0123456789";
const S = "!@#$%^&*()-_=+";

// slider value
lengthSlider.oninput = () => {
  lengthValue.textContent = lengthSlider.value;
};

// generate password
function generatePassword() {
  let chars = "";
  let password = "";

  if (upper.checked) chars += U;
  if (lower.checked) chars += L;
  if (nums.checked) chars += N;
  if (syms.checked) chars += S;

  if (!chars) {
    alert("Select at least one option");
    return;
  }

  for (let i = 0; i < lengthSlider.value; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  passwordInput.value = password;
  updateStrength(password);
}

generateBtn.onclick = generatePassword;
window.onload = generatePassword;

// strength
function updateStrength(pwd) {
  let score = pwd.length * 4;

  if (/[A-Z]/.test(pwd)) score += 15;
  if (/[a-z]/.test(pwd)) score += 15;
  if (/[0-9]/.test(pwd)) score += 15;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 15;

  score = Math.min(score, 100);
  bar.style.width = score + "%";

  if (score < 40) {
    bar.style.background = "#fc8181";
    label.textContent = "Weak";
  } else if (score < 70) {
    bar.style.background = "#fbd38d";
    label.textContent = "Medium";
  } else {
    bar.style.background = "#68d391";
    label.textContent = "Strong";
  }
}

// copy
copyBtn.onclick = () => {
  if (!passwordInput.value) return;

  navigator.clipboard.writeText(passwordInput.value);

  copyBtn.classList.remove("far", "fa-copy");
  copyBtn.classList.add("fas", "fa-check");
  copyBtn.style.color = "green";

  setTimeout(() => {
    copyBtn.classList.remove("fas", "fa-check");
    copyBtn.classList.add("far", "fa-copy");
    copyBtn.style.color = "";
  }, 1200);
};
