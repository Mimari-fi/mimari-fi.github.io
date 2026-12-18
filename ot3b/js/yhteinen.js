// Kaikille sivuille yhteiset toiminnot: hampurilaisvalikko, teemanvaihto ja sivunvaihtoefekti.

// ----- Hampurilaisvalikko -----

const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("paavalikko");

menuButton.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  // aria-expanded kertoo ruudunlukijalle, onko valikko auki
  menuButton.setAttribute("aria-expanded", isOpen);
});

// ----- Teemanvaihto -----

const themeButton = document.querySelector(".theme-toggle");
const themeLabel = themeButton.querySelector(".theme-label");
const themeIcon = themeButton.querySelector("i");

// Päivittää painikkeen tekstin ja ikonin nykyisen teeman mukaan
function updateThemeButton() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  themeButton.setAttribute("aria-pressed", isDark);
  themeLabel.textContent = isDark ? "Vaalea teema" : "Tumma teema";
  themeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

themeButton.addEventListener("click", function () {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  // Tallennus localStorageen: teema pysyy, kun sivua vaihdetaan
  try {
    localStorage.setItem("theme", newTheme);
  } catch (error) {
    // Jos tallennus ei onnistu, teema vaihtuu silti tällä sivulla
  }
  updateThemeButton();
});

updateThemeButton();

// ----- Sivunvaihtoefekti (fade) -----

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".main-nav a, .logo").forEach(function (link) {
  link.addEventListener("click", function (event) {
    const target = link.getAttribute("href");
    // Ei efektiä, jos ollaan jo samalla sivulla tai käyttäjä haluaa vähemmän liikettä
    if (reduceMotion || link.getAttribute("aria-current") === "page") {
      return;
    }
    event.preventDefault();
    document.body.classList.add("fade-out");
    // Vaihdetaan sivua, kun himmennys on ehtinyt näkyä
    setTimeout(function () {
      window.location.href = target;
    }, 250);
  });
});

// Kun käyttäjä palaa Takaisin-painikkeella, selain voi näyttää vanhan himmennetyn sivun
window.addEventListener("pageshow", function () {
  document.body.classList.remove("fade-out");
});
