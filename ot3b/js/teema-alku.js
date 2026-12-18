// Asettaa tallennetun teeman ennen kuin sivu piirretään.
// Jos tallennusta ei ole, käytetään käyttöjärjestelmän asetusta.
(function () {
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (error) {
    // Selain voi estää localStoragen, jolloin käytetään oletusta
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
})();
