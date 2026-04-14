const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");
const blowSound = document.getElementById("blowSound");

// 👉 CLICK INICIAL
startBtn.addEventListener("click", () => {
  // 🔊 desbloquear audio correctamente
  if (blowSound) {
    blowSound.currentTime = 0;
    blowSound.play()
      .then(() => {
        blowSound.pause();
        blowSound.currentTime = 0;
      })
      .catch(() => {});
  }

  // 🔥 apagar vela ANTES de ocultar
  setTimeout(() => {
    apagarVela();
  }, 2500);

  // ⏳ transición
  setTimeout(() => {
    document.getElementById("inicio").style.display = "none";

    music.play().catch(()=>{});

    const sobre = document.createElement("div");
    sobre.classList.add("sobre");

    createConfetti();

    const tapa = document.createElement("div");
    tapa.classList.add("tapa");

    sobre.appendChild(tapa);
    document.body.appendChild(sobre);

    // 🎬 animación automática
    setTimeout(() => {
      sobre.classList.add("abierto");
    }, 400);

    setTimeout(() => {
      sobre.classList.add("fade-out");
    }, 900);

    setTimeout(() => {
      sobre.remove();
      mostrarCarta();
    }, 1600);

  }, 3200);
});

// 💌 MOSTRAR CARTA
function mostrarCarta() {
  const carta = document.createElement("div");
  carta.classList.add("carta");

  carta.innerHTML = `
    <h2>💙 Para Liz 💙</h2>
    <p id="texto"></p>
  `;

  document.body.appendChild(carta);

  setTimeout(() => {
    carta.classList.add("mostrar");

    createHearts();
    createSparkles();

    escribirTexto();
  }, 100);
}

// ✍️ TEXTO
function escribirTexto() {
  const texto = document.getElementById("texto");

  const mensaje = `
Hola Liz,

Hoy es un día muy especial 💖

Solo quería recordarte lo increíble que eres y lo afortunado que soy de tenerte como amiga.

Gracias por cada risa, cada momento y cada recuerdo 🌸

Espero que este nuevo año esté lleno de cosas bonitas ✨

Nunca cambies, porque así eres increíble 💙

Feliz cumpleaños 🎂
  `;

  let i = 0;

  function escribir() {
    if (i < mensaje.length) {
      texto.innerHTML += mensaje[i] === "\n" ? "<br>" : mensaje[i];
      i++;
      setTimeout(escribir, 35);
    } else {
      const firma = document.createElement("div");
      firma.classList.add("firma");
      firma.innerText = "— Alejandro 💙";

      document.querySelector(".carta").appendChild(firma);

      setTimeout(() => {
        firma.classList.add("terminada");
      }, 3000);
    }
  }

  escribir();
}

// 💞 CORAZONES
function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }, 300);
}

// ✨ PARTÍCULAS
function createSparkles() {
  setInterval(() => {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 3000);
  }, 200);
}

// 🎊 CONFETTI
function createConfetti() {
  setInterval(() => {
    const confetti = document.createElement("div");

    const colors = ["pink", "light", "white"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    confetti.classList.add("confetti", randomColor);

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 6000);
  }, 200);
}

// 💨 APAGAR VELA (FIX FINAL 🔥)
function apagarVela() {
  const flames = document.querySelectorAll(".flame");

  flames.forEach((flame) => {

    // 💨 soplido visual
    const blow = document.createElement("div");
    blow.classList.add("blow");
    flame.parentElement.appendChild(blow);

    // 🔊 sonido (FIX IMPORTANTE)
    if (blowSound) {
      blowSound.currentTime = 0;
      blowSound.play().catch(() => {});
    }

    setTimeout(() => {
      // 🔥 apagar
      flame.classList.add("off");

      // 🌫️ humo
      const smoke = document.createElement("div");
      smoke.classList.add("smoke");
      flame.parentElement.appendChild(smoke);

      setTimeout(() => smoke.remove(), 2000);

      // 🎊 explosión
      for (let i = 0; i < 20; i++) {
        const piece = document.createElement("div");
        piece.classList.add("confettiBurst");

        const colors = ["#ff4da6", "#ffd6e7", "#ffffff"];
        piece.style.background =
          colors[Math.floor(Math.random() * colors.length)];

        piece.style.setProperty("--x", Math.random() * 200 - 100 + "px");
        piece.style.setProperty("--y", Math.random() * -200 + "px");

        flame.parentElement.appendChild(piece);

        setTimeout(() => piece.remove(), 1000);
      }

    }, 300);
  });
}