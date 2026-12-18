// Junat: Helsingistä lähtevät junat, jotka pysähtyvät Keravalla.

const TRAINS_URL =
  "https://rata.digitraffic.fi/api/v1/live-trains/station/HKI?departing_trains=100&include_nonstopping=false";
const STATIONS_URL = "https://rata.digitraffic.fi/api/v1/metadata/stations";
const MAX_ROWS = 15;

async function showTrains() {
  try {
    const trains = await getJson(TRAINS_URL);
    const stations = await getJson(STATIONS_URL);

    // Asemakoodit nimiksi: "KE" -> "Kerava"
    const stationNames = {};
    for (const station of stations) {
      stationNames[station.stationShortCode] = station.stationName.replace(" asema", "");
    }

    const now = new Date();
    const rows = [];

    // Ulompi silmukka käy läpi junat, sisempi yhden junan aikataulurivit
    for (const train of trains) {
      let departure = null;   // lähtö Helsingistä
      let arrival = null;     // saapuminen Keravalle

      for (const row of train.timeTableRows) {
        if (row.stationShortCode === "HKI" && row.type === "DEPARTURE") {
          departure = row;
        }
        // Vain asemat, joilla juna oikeasti pysähtyy matkustajia varten
        if (row.stationShortCode === "KE" && row.type === "ARRIVAL" && row.commercialStop) {
          arrival = row;
        }
      }

      // Mukaan vain junat, jotka lähtevät Helsingistä, pysähtyvät Keravalla eivätkä ole jo lähteneet
      if (departure && arrival && !train.cancelled && new Date(departure.scheduledTime) > now) {
        const last = train.timeTableRows[train.timeTableRows.length - 1];
        rows.push({
          name: train.commuterLineID ? train.commuterLineID + "-juna" : train.trainType + " " + train.trainNumber,
          departureTime: departure.scheduledTime,
          track: departure.commercialTrack || "–",
          arrivalTime: arrival.scheduledTime,
          destination: stationNames[last.stationShortCode] || last.stationShortCode,
          type: train.trainCategory === "Long-distance" ? "Kaukojuna" : "Lähijuna",
        });
      }
    }

    // Järjestetään lähtöajan mukaan ja otetaan seuraavat
    rows.sort(function (a, b) {
      return new Date(a.departureTime) - new Date(b.departureTime);
    });

    const tbody = document.getElementById("trains");
    for (const item of rows.slice(0, MAX_ROWS)) {
      const tr = document.createElement("tr");
      const cells = [item.name, formatTime(item.departureTime), item.track,
                     formatTime(item.arrivalTime), item.destination, item.type];
      for (const value of cells) {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }

    if (rows.length === 0) {
      setStatus("Keravalle pysähtyviä junia ei löytynyt seuraavista lähdöistä.");
    } else {
      setStatus("");
      document.getElementById("trainTable").hidden = false;
    }
  } catch (error) {
    setStatus("Junatietojen haku epäonnistui: " + error.message, true);
  }
}

showTrains();
