const intro = document.getElementById('intro');
const INTRO_MS = 7000;

function closeIntro() {
  intro.classList.add('hide');
  setTimeout(() => intro.remove(), 1000);
}

setTimeout(closeIntro, INTRO_MS);
