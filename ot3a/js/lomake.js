// Lomakkeen käsittely: luetaan syötteet ja kirjoitetaan ne lomakkeen alle.

const form = document.getElementById("lukupiiriLomake");
const result = document.getElementById("tulos");

form.addEventListener("submit", function (event) {
  // Estetään sivun uudelleenlataus. Selain on jo tarkistanut pakolliset kentät.
  event.preventDefault();

  // Tekstikentät luetaan id:n avulla
  const name = document.getElementById("nimi").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("puhelin").value.trim();
  const message = document.getElementById("viesti").value.trim();

  // Radiopainikkeista luetaan se, joka on valittuna (:checked)
  const participation = document.querySelector('input[name="osallistuminen"]:checked').value;

  // Valintaruuduista kerätään kaikki valitut taulukkoon
  const genres = [];
  const checkedGenres = document.querySelectorAll('input[name="genre"]:checked');
  for (const box of checkedGenres) {
    genres.push(box.value);
  }

  // Alasvetovalikon arvo
  const pace = document.getElementById("tahti").value;

  // Tyhjennetään edellinen tulos ja rakennetaan uusi
  result.innerHTML = "";

  const greeting = document.createElement("h2");
  greeting.textContent = "Kiitos mielenkiinnosta, " + name + "! Ilmoittautumisesi on vastaanotettu.";
  result.appendChild(greeting);

  const list = document.createElement("dl");
  addRow(list, "Sähköposti", email);
  addRow(list, "Puhelin", phone || "ei annettu");
  addRow(list, "Osallistuminen", participation);
  addRow(list, "Lempigenret", genres.length > 0 ? genres.join(", ") : "ei valittu");
  addRow(list, "Lukutahti", pace + " kirjaa kuukaudessa");
  addRow(list, "Viestisi", message || "ei viestiä");
  result.appendChild(list);

  result.hidden = false;
});

// Tyhjennä-painike piilottaa myös tuloksen
form.addEventListener("reset", function () {
  result.hidden = true;
  result.innerHTML = "";
});

// Lisää kuvauslistaan otsikon (dt) ja arvon (dd).
// textContent estää käyttäjän syöttämää tekstiä toimimasta HTML-koodina.
function addRow(list, label, value) {
  const term = document.createElement("dt");
  term.textContent = label;
  const detail = document.createElement("dd");
  detail.textContent = value;
  list.appendChild(term);
  list.appendChild(detail);
}
