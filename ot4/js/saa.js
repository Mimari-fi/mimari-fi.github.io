// Sää: haetaan Helsingin tämänhetkinen sää Open-Meteo-palvelusta.

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=60.17&longitude=24.94&current_weather=true";

// Sääkoodit (WMO) suomeksi ja Font Awesome -ikoni kullekin
const WEATHER_CODES = {
  0: ["Selkeää", "fa-sun"],
  1: ["Enimmäkseen selkeää", "fa-sun"],
  2: ["Puolipilvistä", "fa-cloud-sun"],
  3: ["Pilvistä", "fa-cloud"],
  45: ["Sumua", "fa-smog"],
  48: ["Huurtavaa sumua", "fa-smog"],
  51: ["Heikkoa tihkua", "fa-cloud-rain"],
  53: ["Tihkusadetta", "fa-cloud-rain"],
  55: ["Voimakasta tihkua", "fa-cloud-rain"],
  56: ["Jäätävää tihkua", "fa-cloud-rain"],
  57: ["Voimakasta jäätävää tihkua", "fa-cloud-rain"],
  61: ["Heikkoa sadetta", "fa-cloud-rain"],
  63: ["Sadetta", "fa-cloud-showers-heavy"],
  65: ["Rankkasadetta", "fa-cloud-showers-heavy"],
  66: ["Jäätävää sadetta", "fa-cloud-showers-heavy"],
  67: ["Voimakasta jäätävää sadetta", "fa-cloud-showers-heavy"],
  71: ["Heikkoa lumisadetta", "fa-snowflake"],
  73: ["Lumisadetta", "fa-snowflake"],
  75: ["Runsasta lumisadetta", "fa-snowflake"],
  77: ["Lumijyväsiä", "fa-snowflake"],
  80: ["Heikkoja sadekuuroja", "fa-cloud-sun-rain"],
  81: ["Sadekuuroja", "fa-cloud-sun-rain"],
  82: ["Voimakkaita sadekuuroja", "fa-cloud-showers-heavy"],
  85: ["Lumikuuroja", "fa-snowflake"],
  86: ["Voimakkaita lumikuuroja", "fa-snowflake"],
  95: ["Ukkosta", "fa-cloud-bolt"],
  96: ["Ukkosta ja raekuuroja", "fa-cloud-bolt"],
  99: ["Voimakasta ukkosta ja rakeita", "fa-cloud-bolt"],
};

// Muuttaa tuulen suunnan asteista ilmansuunnaksi (mistä tuulee)
function compassDirection(degrees) {
  const directions = ["pohjoisesta", "koillisesta", "idästä", "kaakosta",
                      "etelästä", "lounaasta", "lännestä", "luoteesta"];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
}

async function showWeather() {
  try {
    const data = await getJson(WEATHER_URL);
    const now = data.current_weather;

    const [description, icon] = WEATHER_CODES[now.weathercode] || ["Tuntematon sää", "fa-question"];

    // Yöllä aurinkoikoni vaihdetaan kuuhun
    const finalIcon = now.is_day === 0 && icon === "fa-sun" ? "fa-moon" : icon;
    document.getElementById("weatherIcon").classList.add(finalIcon);

    document.getElementById("temperature").textContent = Math.round(now.temperature) + " °C";
    document.getElementById("weatherText").textContent = description;

    // Palvelu antaa tuulen km/h, Suomessa tuuli ilmoitetaan yleensä m/s
    const windMs = (now.windspeed / 3.6).toFixed(1);
    document.getElementById("wind").textContent = windMs + " m/s (" + now.windspeed + " km/h)";
    document.getElementById("windDirection").textContent =
      compassDirection(now.winddirection) + " (" + now.winddirection + "°)";

    // Aika on GMT-aikaa ilman Z-kirjainta, joten lisätään se ennen muunnosta
    document.getElementById("measured").textContent = formatDateTime(now.time + "Z");

    document.getElementById("weather").hidden = false;
    setStatus("");
  } catch (error) {
    setStatus("Säätietojen haku epäonnistui: " + error.message, true);
  }
}

showWeather();
