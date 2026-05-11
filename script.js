const questions = [
  {
    prompt: 'Si f(x) = 2x + 3, ¿cuál es el valor de f(2)?',
    options: ['4', '7', '5', '3'],
    answer: '7',
    concept: 'Sustituye x = 2 en la función: 2·2 + 3 = 7. Las funciones lineales tienen forma f(x)=mx+b.',
    plot: (x) => 2 * x + 3
  },
  {
    prompt: '¿Cuál es la gráfica de f(x)=x^2? ¿Es parabólica o lineal?',
    options: ['Parabólica', 'Lineal', 'Recta horizontal', 'Circunferencia'],
    answer: 'Parabólica',
    concept: 'La función cuadrática f(x)=x^2 se representa como una parábola. Esto es diferente a una función lineal.',
    plot: (x) => x * x
  },
  {
    prompt: 'Si f(x)=x-4, ¿cuál es f(5)?',
    options: ['1', '9', '0', '5'],
    answer: '1',
    concept: 'Sustituye x=5: 5-4=1. Una función resta un número fijo cuando tiene forma x-4.',
    plot: (x) => x - 4
  },
  {
    prompt: '¿Qué tipo de función es f(x)=3x?',
    options: ['Lineal', 'Cuadrática', 'Constante', 'Exponencial'],
    answer: 'Lineal',
    concept: 'La función f(x)=3x es lineal porque su gráfica es una recta que pasa por el origen.',
    plot: (x) => 3 * x
  },
  {
    prompt: 'Si f(x)=x^2-1, ¿cuál es f(1)?',
    options: ['0', '2', '1', '-1'],
    answer: '0',
    concept: 'Sustituye x=1: 1^2 - 1 = 0. Aquí ves cómo el término constante cambia la altura de la parábola.',
    plot: (x) => x * x - 1
  },
  {
    prompt: '¿Cuál es la pendiente de la función f(x)=4x + 2?',
    options: ['4', '2', '1', '0'],
    answer: '4',
    concept: 'En f(x)=mx+b, m es la pendiente. Aquí m=4, así que la recta sube 4 unidades por cada unidad en x.',
    plot: (x) => 4 * x + 2
  },
  {
    prompt: 'Si f(x)=5, ¿qué tipo de función es?',
    options: ['Constante', 'Lineal', 'Cuadrática', 'Exponencial'],
    answer: 'Constante',
    concept: 'Una función constante siempre da el mismo valor, sin importar x. Su gráfica es una línea horizontal.',
    plot: (x) => 5
  },
  {
    prompt: 'Evalúa f(x)=x^2 + 3 en x=2.',
    options: ['7', '5', '8', '4'],
    answer: '7',
    concept: 'Sustituye x=2: 2^2 + 3 = 4 + 3 = 7. El término constante eleva la parábola.',
    plot: (x) => x * x + 3
  },
  {
    prompt: '¿Qué función tiene una gráfica que es una recta horizontal?',
    options: ['f(x)=x', 'f(x)=x^2', 'f(x)=5', 'f(x)=2^x'],
    answer: 'f(x)=5',
    concept: 'Una función constante como f(x)=5 no cambia con x, por eso es horizontal.',
    plot: (x) => 5
  },
  {
    prompt: 'Si f(x)=2^x, ¿cuál es f(0)?',
    options: ['1', '0', '2', '4'],
    answer: '1',
    concept: 'Cualquier número elevado a 0 es 1. Las funciones exponenciales crecen rápidamente.',
    plot: (x) => Math.pow(2, x)
  },
  {
    prompt: '¿Cuál es el dominio de f(x)=x^2?',
    options: ['Todos los números reales', 'Solo números positivos', 'Solo números enteros', 'Ninguno'],
    answer: 'Todos los números reales',
    concept: 'Puedes elevar cualquier número real al cuadrado, así que el dominio es todo R.',
    plot: (x) => x * x
  },
  {
    prompt: 'Evalúa f(x)=3x - 1 en x=3.',
    options: ['8', '10', '6', '9'],
    answer: '8',
    concept: '3·3 - 1 = 9 - 1 = 8. La pendiente es 3, baja 1 unidad.',
    plot: (x) => 3 * x - 1
  },
  {
    prompt: '¿Qué función es creciente para todos los valores de x?',
    options: ['f(x)=x^2', 'f(x)=-x', 'f(x)=2^x', 'f(x)=0'],
    answer: 'f(x)=2^x',
    concept: 'Las funciones exponenciales como 2^x siempre aumentan a medida que x crece.',
    plot: (x) => Math.pow(2, x)
  },
  {
    prompt: 'Si f(x)=x^2, ¿cuál es f(-2)?',
    options: ['4', '-4', '2', '-2'],
    answer: '4',
    concept: '(-2)^2 = 4. Las funciones cuadráticas dan resultados positivos para x negativo.',
    plot: (x) => x * x
  },
  {
    prompt: '¿Cuál es la intersección con el eje y de f(x)=x + 3?',
    options: ['3', '1', '0', 'x'],
    answer: '3',
    concept: 'Cuando x=0, f(0)=0+3=3. Es el punto donde cruza el eje y.',
    plot: (x) => x + 3
  }
];

const debugEl = document.getElementById('status');
debugEl.textContent = "Script cargado";

const totalRounds = questions.length;
let currentRound = 0;
let score = 0;
let musicInterval = null;
let musicEnabled = false;
let audioContext = null;

const questionEl = document.getElementById('question');
const messageEl = document.getElementById('message');
const optionsEl = document.getElementById('options');
const conceptEl = document.getElementById('concept');
const scoreEl = document.getElementById('score');
const roundEl = document.getElementById('round');
const levelEl = document.getElementById('level');
const totalEl = document.getElementById('total');
const restartBtn = document.getElementById('restart');
const musicToggleBtn = document.getElementById('music-toggle');
const bgMusic = document.getElementById('background-music');
const canvas = document.getElementById('plot');
const ctx = canvas.getContext('2d');
debugEl.textContent += "Canvas: " + (canvas ? "OK" : "NULL") + ", Ctx: " + (ctx ? "OK" : "NULL") + ". ";

function startGame() {
  document.getElementById('status').textContent = "Juego iniciado";
  currentRound = 0;
  score = 0;
  scoreEl.textContent = score;
  totalEl.textContent = totalRounds;
  updateLevel();
  messageEl.textContent = '¡Haz clic en una respuesta para empezar!';
  musicToggleBtn.textContent = musicEnabled ? 'Detener música' : 'Activar música';
  showQuestion();
}

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
}

// Desbloquear audio context en primera interacción
document.addEventListener('click', () => {
  getAudioContext();
}, { once: true });

function playSound(type) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    let frequency = 440;
    let waveform = 'sine';

    if (type === 'correct') {
      frequency = 760;
      waveform = 'triangle';
    } else if (type === 'wrong') {
      frequency = 260;
      waveform = 'sine';
    } else if (type === 'click') {
      frequency = 540;
      waveform = 'square';
    } else if (type === 'restart') {
      frequency = 520;
      waveform = 'triangle';
    }

    oscillator.type = waveform;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.24);
  } catch (error) {
    console.log('Error en sonido:', error);
  }
}

const frecuencias = {
  "C4": 261.63,
  "D4": 293.66,
  "E4": 329.63,
  "G4": 392.00,
  "A4": 440.00,
  "B4": 493.88,
  "C5": 523.25,
  "D5": 587.33,
  "E5": 659.25,
  "G5": 783.99
};

const musicNotes = [261.63, 293.66, 329.63, 349.23, 392, 440]; // Notas de Do mayor: Do, Re, Mi, Fa, Sol, La

const cancion = [
  { nota: "C4", duracion: 300 },
  { nota: "E4", duracion: 300 },
  { nota: "G4", duracion: 300 },
  { nota: "C5", duracion: 600 },

  { nota: "G4", duracion: 300 },
  { nota: "E4", duracion: 300 },
  { nota: "D4", duracion: 300 },
  { nota: "E4", duracion: 300 },
  { nota: "G4", duracion: 600 },

  { nota: "A4", duracion: 300 },
  { nota: "G4", duracion: 300 },
  { nota: "E4", duracion: 300 },
  { nota: "C4", duracion: 600 },

  { nota: "D4", duracion: 300 },
  { nota: "E4", duracion: 300 },
  { nota: "G4", duracion: 300 },
  { nota: "A4", duracion: 600 },

  { nota: "C5", duracion: 300 },
  { nota: "B4", duracion: 300 },
  { nota: "A4", duracion: 300 },
  { nota: "G4", duracion: 600 },

  { nota: "E4", duracion: 300 },
  { nota: "D4", duracion: 300 },
  { nota: "C4", duracion: 600 },

  { nota: "C4", duracion: 300 },
  { nota: "G4", duracion: 300 },
  { nota: "E4", duracion: 300 },
  { nota: "C4", duracion: 800 }
];

const error = [
  { nota: "E4", duracion: 200 },
  { nota: "D4", duracion: 200 },
  { nota: "C4", duracion: 400 }
];

const victoria = [
  { nota: "C5", duracion: 200 },
  { nota: "D5", duracion: 200 },
  { nota: "E5", duracion: 200 },
  { nota: "G5", duracion: 400 },
  { nota: "E5", duracion: 200 },
  { nota: "G5", duracion: 600 }
];

function tocarMelodia(melodia) {
  const ctx = getAudioContext();
  let tiempo = ctx.currentTime;

  melodia.forEach(nota => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.frequency.value = frecuencias[nota.nota];
    osc.type = "triangle";

    // suavizar sonido
    gain.gain.setValueAtTime(0, tiempo);
    gain.gain.linearRampToValueAtTime(0.3, tiempo + 0.02);
    gain.gain.linearRampToValueAtTime(0, tiempo + nota.duracion / 1000);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(tiempo);
    osc.stop(tiempo + nota.duracion / 1000);

    tiempo += nota.duracion / 1000;
  });
}

function playMusicNote(frequency, delay = 0) {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + delay + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.25);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + 0.28);
}

function startMusic() {
  if (musicEnabled) return;
  musicEnabled = true;
  musicToggleBtn.textContent = 'Detener música';
  if (bgMusic && bgMusic.src && bgMusic.src !== window.location.href) {
    bgMusic.volume = 0.5;
    bgMusic.play().catch((error) => {
      console.log('Error reproduciendo música:', error);
      // Fallback a tonos generados
      startGeneratedMusic();
    });
    return;
  }
  startGeneratedMusic();
}

function startGeneratedMusic() {
  if (musicInterval) return;
  const playMelody = () => {
    tocarMelodia(cancion);
  };
  playMelody();
  const totalDuration = cancion.reduce((sum, nota) => sum + nota.duracion, 0);
  musicInterval = setInterval(playMelody, totalDuration);
}

function stopMusic() {
  if (bgMusic && !bgMusic.paused) {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
  musicEnabled = false;
  musicToggleBtn.textContent = 'Activar música';
}

function toggleMusic() {
  if (musicEnabled) stopMusic();
  else startMusic();
}

function showMessage(text) {
  messageEl.textContent = text;
  messageEl.classList.add('pulse');
  setTimeout(() => messageEl.classList.remove('pulse'), 340);
}

function animateScore() {
  scoreEl.classList.add('score-bounce');
  setTimeout(() => scoreEl.classList.remove('score-bounce'), 350);
}

function updateLevel() {
  levelEl.textContent = Math.min(totalRounds, currentRound + 1);
}

function showQuestion() {
  console.log('Mostrando ejercicio número:', currentRound + 1);
  if (currentRound >= totalRounds) {
    questionEl.textContent = `¡Juego terminado! Obtuviste ${score} de ${totalRounds} puntos.`;
    optionsEl.innerHTML = '';
    conceptEl.textContent = 'Reinicia para jugar otra vez y seguir practicando funciones.';
    messageEl.textContent = '¡Buen trabajo! Reinicia para volver a jugar.';
    playSound('restart');
    drawPlot(null);
    return;
  }

  const question = questions[currentRound];
  questionEl.textContent = question.prompt;
  optionsEl.innerHTML = '';
  conceptEl.textContent = 'Selecciona una respuesta para ver la explicación.';
  roundEl.textContent = currentRound + 1;

  question.options.forEach((optionText) => {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.textContent = optionText;
    button.addEventListener('click', () => {
      playSound('click');
      handleAnswer(optionText, button);
    });
    optionsEl.appendChild(button);
  });

  updateLevel();
  messageEl.textContent = 'Elige con confianza y observa la gráfica.';
  drawPlot(question.plot);
}

function handleAnswer(selected, button) {
  const question = questions[currentRound];
  const buttons = [...optionsEl.querySelectorAll('button')];
  buttons.forEach((btn) => btn.disabled = true);

  if (selected === question.answer) {
    score += 1;
    scoreEl.textContent = score;
    button.classList.add('correct');
    showMessage('¡Muy bien! Has aprendido algo nuevo.');
    tocarMelodia(victoria);
    animateScore();
    conceptEl.textContent = `¡Correcto! ${question.concept}`;
  } else {
    button.classList.add('wrong');
    showMessage('¡Intenta de nuevo en el siguiente ejercicio!');
    tocarMelodia(error);
    conceptEl.textContent = `Incorrecto. ${question.concept}`;
  }

  debugEl.textContent += "Waiting 2 seconds. ";
  setTimeout(() => {
    currentRound += 1;
    showQuestion();
  }, 2000);
}

function drawPlot(func) {
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);

  // Fondo de cuadrícula
  ctx.fillStyle = '#f7fafc';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = '#d0d7de';
  ctx.lineWidth = 1;

  for (let x = 0; x <= width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  for (let y = 0; y <= height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Ejes
  ctx.strokeStyle = '#2a6f97';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(width / 2, 0);
  ctx.lineTo(width / 2, height);
  ctx.stroke();

  if (!func) {
    ctx.fillStyle = '#123';
    ctx.font = '16px Arial';
    ctx.fillText('Selecciona un ejercicio para ver su gráfica.', 20, 30);
    return;
  }

  ctx.strokeStyle = '#ff6f61';
  ctx.lineWidth = 3;
  ctx.beginPath();

  const scaleX = 20;
  const scaleY = 18;
  const originX = width / 2;
  const originY = height / 2;

  for (let ix = -15; ix <= 15; ix += 0.1) {
    const x = ix;
    const y = func(x);
    const canvasX = originX + x * scaleX;
    const canvasY = originY - y * scaleY;
    if (ix === -15) ctx.moveTo(canvasX, canvasY);
    else ctx.lineTo(canvasX, canvasY);
  }

  ctx.stroke();
}

restartBtn.addEventListener('click', () => {
  playSound('restart');
  startGame();
});

musicToggleBtn.addEventListener('click', () => {
  playSound('click');
  toggleMusic();
});

startGame();
