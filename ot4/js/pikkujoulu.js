// Pikkujoulu: haetaan oma JSON-tiedosto ja näytetään sen tiedot.

async function showParty() {
  try {
    const party = await getJson("data/pikkujoulu.json");

    // Sisäkkäinen objekti teema
    document.getElementById("theme").textContent = party.teema.otsikko;
    document.getElementById("themeDescription").textContent = party.teema.kuvaus;

    // Päivämäärä muutetaan muodosta 2026-12-19 muotoon "lauantai 19.12.2026"
    const date = new Date(party.aika.paiva + "T12:00:00");
    document.getElementById("date").textContent = date.toLocaleDateString("fi-FI", {
      weekday: "long", day: "numeric", month: "numeric", year: "numeric",
    });
    document.getElementById("time").textContent = "klo " + party.aika.alkaa + "–" + party.aika.paattyy;

    // Kaksi tasoa sisäkkäin: tila -> osoite -> katu
    const venue = party.tila;
    const address = venue.osoite.katu + ", " + venue.osoite.postinumero + " " + venue.osoite.kaupunki;
    const accessible = venue.esteeton ? "esteetön" : "ei esteetön";
    document.getElementById("venue").textContent =
      venue.nimi + ", " + address + " (" + venue.kapasiteetti + " henkeä, " + accessible + ")";

    // Numero ja taulukon pituus: tarkistetaan, että ne täsmäävät
    document.getElementById("count").textContent =
      party.osallistujamaara + " (ilmoittautuneita listalla " + party.osallistujat.length + ")";

    // Taulukko merkkijonoja yhdeksi tekstiksi
    document.getElementById("menu").textContent = party.tarjoilu.join(", ");

    // Taulukko objekteja: ohjelma
    const program = document.getElementById("program");
    for (const item of party.ohjelma) {
      const li = document.createElement("li");
      const time = document.createElement("strong");
      time.textContent = item.klo + " ";
      li.appendChild(time);
      li.append(item.tapahtuma);
      program.appendChild(li);
    }

    // Taulukko merkkijonoja: nimet
    const names = document.getElementById("names");
    for (const name of party.osallistujat) {
      const li = document.createElement("li");
      li.textContent = name;
      names.appendChild(li);
    }

    document.getElementById("party").hidden = false;
    setStatus("");
  } catch (error) {
    setStatus("Pikkujoulujen tietojen haku epäonnistui: " + error.message, true);
  }
}

showParty();
