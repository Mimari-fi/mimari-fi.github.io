// Liikennekamerat: Pasilaa lähimmät kelikamera-asemat Hakamäentiellä.

const STATIONS = ["C01590", "C01587", "C01680"];
const API = "https://tie.digitraffic.fi/api/weathercam/v1/stations/";

async function showCameras() {
  const list = document.getElementById("cameras");
  list.innerHTML = "";
  setStatus("Ladataan kuvia…");

  try {
    for (const stationId of STATIONS) {
      // Aseman perustiedot (nimi ja kamerat) ja tuoreimmat kuvausajat haetaan kahdesta osoitteesta
      const station = await getJson(API + stationId);
      const latest = await getJson(API + stationId + "/data");

      for (const preset of station.properties.presets) {
        // Etsitään tämän kameran viimeisin kuvausaika data-vastauksesta
        const measured = latest.presets.find(function (p) {
          return p.id === preset.id;
        });

        const li = document.createElement("li");
        const figure = document.createElement("figure");

        const img = document.createElement("img");
        // Kuvan osoite muodostuu kameran tunnuksesta. ?t=... estää selainta näyttämästä vanhaa kuvaa välimuistista
        img.src = "https://weathercam.digitraffic.fi/" + preset.id + ".jpg?t=" + Date.now();
        img.alt = "Kelikameran kuva: " + preset.presentationName;
        img.width = 1280;
        img.height = 720;
        figure.appendChild(img);

        const caption = document.createElement("figcaption");
        const name = document.createElement("strong");
        name.textContent = preset.presentationName;
        caption.appendChild(name);
        caption.append(" · kuvattu " + (measured ? formatTime(measured.measuredTime) : "ei tietoa"));
        figure.appendChild(caption);

        li.appendChild(figure);
        list.appendChild(li);
      }
    }
    setStatus("");
  } catch (error) {
    setStatus("Kameratietojen haku epäonnistui: " + error.message, true);
  }
}

document.getElementById("refresh").addEventListener("click", showCameras);

showCameras();
