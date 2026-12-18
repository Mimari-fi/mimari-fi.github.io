// Etusivu: haetaan opintojakson tiedot JSON-tiedostosta.

const COURSE_URL = "https://jaakkola.github.io/json/verkkosivusto.json";

async function showCourse() {
  try {
    const data = await getJson(COURSE_URL);

    // Yksittäiset arvot
    document.getElementById("courseTitle").textContent = data.otsikko;
    document.getElementById("courseDescription").textContent = data.kuvaus;

    // Linkitetty kuva
    const image = document.getElementById("courseImage");
    image.src = data.kuva;
    image.alt = "Kuvitus: " + data.otsikko;

    // Sisäkkäinen objekti: data.opintojakso.nimi jne.
    document.getElementById("courseName").textContent = data.opintojakso.nimi;
    document.getElementById("courseCode").textContent = data.opintojakso.tunnus;
    document.getElementById("courseCredits").textContent = data.opintojakso.opintopisteet + " op";

    // Taulukko merkkijonoja: jokaisesta tulee listan rivi
    const contents = document.getElementById("contents");
    for (const item of data.sisalto) {
      const li = document.createElement("li");
      li.textContent = item;
      contents.appendChild(li);
    }

    // Taulukko objekteja: jokaisesta tulee linkki
    const techniques = document.getElementById("techniques");
    for (const technique of data.tekniikat) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = technique.linkki;
      link.textContent = technique.aihe;
      li.appendChild(link);
      techniques.appendChild(li);
    }

    document.getElementById("course").hidden = false;
    document.getElementById("topicsSection").hidden = false;
    setStatus("");
  } catch (error) {
    setStatus("Tietojen haku epäonnistui: " + error.message, true);
  }
}

showCourse();
