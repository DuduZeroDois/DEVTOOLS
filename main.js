// Color Picker
const pickr = Pickr.create({
  el: '#color-picker',
  theme: 'classic',
  default: '#ff0000',
  components: {
    palette: true,
    preview: true,
    opacity: false,
    hue: true,
    interaction: {
      hex: true,
      input: true,
      save: true
    }
  }
});

pickr.on('change', (color) => {
  document.getElementById('colorValue').textContent = color.toHEXA().toString();
});

// Calculadora
function insert(val) {
  document.getElementById('calcDisplay').value += val;
}
function clearCalc() {
  document.getElementById('calcDisplay').value = '';
}
function calculate() {
  let display = document.getElementById('calcDisplay');
  try {
    display.value = eval(display.value);
  } catch(e) {
    display.value = 'Erro';
  }
}

// Biblioteca Favoritas com localStorage
function renderLibraries() {
  const list = document.getElementById('libraryList');
  list.innerHTML = '';
  const arr = JSON.parse(localStorage.getItem('libraries') || '[]');
  arr.forEach((value, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${value}</span>
      <button onclick="copyLibrary(this)">Copiar</button>
      <button class="remove-btn" onclick="removeLibrary(${idx})">Excluir</button>
    `;
    list.appendChild(li);
  });
}
function addLibrary() {
  const input = document.getElementById('libName');
  const value = input.value.trim();
  if(value) {
    const arr = JSON.parse(localStorage.getItem('libraries') || '[]');
    arr.push(value);
    localStorage.setItem('libraries', JSON.stringify(arr));
    input.value = '';
    renderLibraries();
  }
}
function copyLibrary(btn) {
  const texto = btn.parentNode.querySelector('span').textContent;
  navigator.clipboard.writeText(texto);
  btn.textContent = 'Copiado!';
  setTimeout(() => btn.textContent = 'Copiar', 1000);
}
function removeLibrary(idx) {
  const arr = JSON.parse(localStorage.getItem('libraries') || '[]');
  arr.splice(idx, 1);
  localStorage.setItem('libraries', JSON.stringify(arr));
  renderLibraries();
}
window.addEventListener('DOMContentLoaded', renderLibraries);

// Verificador de Contraste de Cores
function getLuminance(hex) {
  hex = hex.replace('#', '');
  if (hex.length === 3)
    hex = hex.split('').map(x => x + x).join('');
  const r = parseInt(hex.substr(0,2),16)/255;
  const g = parseInt(hex.substr(2,2),16)/255;
  const b = parseInt(hex.substr(4,2),16)/255;
  const a = [r,g,b].map(v => v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055,2.4));
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}
function getContrastRatio(hex1, hex2) {
  const lum1 = getLuminance(hex1);
  const lum2 = getLuminance(hex2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return ((brightest + 0.05) / (darkest + 0.05)).toFixed(2);
}
function updateContrastChecker() {
  const bg = document.getElementById('bgColor').value;
  const fg = document.getElementById('fgColor').value;
  document.getElementById('contrastExample').style.background = bg;
  document.getElementById('contrastExample').style.color = fg;
  const ratio = getContrastRatio(bg, fg);
  let result = `Razão de contraste: <b>${ratio}:1</b><br>`;
  if (ratio >= 7) {
    result += "Excelente!";
  } else if (ratio >= 4.5) {
    result += "Bom.";
  } else if (ratio >= 3) {
    result += "Médio.";
  } else {
    result += "<span style='color:#ff6868'><b>Baixo contraste! ruim.</b></span>";
  }
  document.getElementById('contrastResult').innerHTML = result;
}
if (document.getElementById('bgColor')) {
  document.getElementById('bgColor').addEventListener('input', updateContrastChecker);
  document.getElementById('fgColor').addEventListener('input', updateContrastChecker);
  updateContrastChecker();
}

// Cronômetro (Timer)
let timerInterval = null;
let timerSeconds = 0;
let timerRunning = false;

function updateTimerDisplay() {
  const h = String(Math.floor(timerSeconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((timerSeconds % 3600) / 60)).padStart(2, '0');
  const s = String(timerSeconds % 60).padStart(2, '0');
  const el = document.getElementById('timerDisplay');
  if (el) el.textContent = `${h}:${m}:${s}`;
}
function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  timerInterval = setInterval(() => {
    timerSeconds++;
    updateTimerDisplay();
  }, 1000);
}
function pauseTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
}
function resetTimer() {
  pauseTimer();
  timerSeconds = 0;
  updateTimerDisplay();
}
if (document.getElementById('timerDisplay')) updateTimerDisplay();
