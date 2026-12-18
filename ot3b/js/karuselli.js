// Kuvakaruselli: näyttää yhden dian kerrallaan.
// Diojen määrä luetaan HTML:stä, joten uuden kuvan voi lisätä pelkällä figure-elementillä.

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");
const prevButton = document.querySelector(".carousel .prev");
const nextButton = document.querySelector(".carousel .next");
const pauseButton = document.querySelector(".carousel .pause");

const INTERVAL_MS = 5000;   // automaattisen vaihdon väli millisekunteina
let current = 0;
let timer = null;

// Luodaan jokaiselle dialle oma pistepainike
slides.forEach(function (slide, index) {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", "Näytä kuva " + (index + 1));
  dot.addEventListener("click", function () {
    showSlide(index);
    restartTimer();
  });
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("button");

// Näyttää dian numerolla index ja piilottaa muut
function showSlide(index) {
  // Jakojäännös kierrättää: viimeisen jälkeen tulee ensimmäinen
  current = (index + slides.length) % slides.length;
  slides.forEach(function (slide, i) {
    slide.hidden = i !== current;
  });
  dots.forEach(function (dot, i) {
    dot.setAttribute("aria-current", i === current);
  });
}

function startTimer() {
  timer = setInterval(function () {
    showSlide(current + 1);
  }, INTERVAL_MS);
}

function restartTimer() {
  if (timer !== null) {
    clearInterval(timer);
    startTimer();
  }
}

prevButton.addEventListener("click", function () {
  showSlide(current - 1);
  restartTimer();
});

nextButton.addEventListener("click", function () {
  showSlide(current + 1);
  restartTimer();
});

// Automaattisen vaihdon voi pysäyttää (saavutettavuus: liikkuva sisältö)
pauseButton.addEventListener("click", function () {
  const icon = pauseButton.querySelector("i");
  if (timer === null) {
    startTimer();
    icon.className = "fa-solid fa-pause";
    pauseButton.setAttribute("aria-label", "Pysäytä automaattinen vaihto");
  } else {
    clearInterval(timer);
    timer = null;
    icon.className = "fa-solid fa-play";
    pauseButton.setAttribute("aria-label", "Käynnistä automaattinen vaihto");
  }
});

showSlide(0);

// Ei automaattista vaihtoa, jos käyttäjä haluaa vähemmän liikettä
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  startTimer();
}
