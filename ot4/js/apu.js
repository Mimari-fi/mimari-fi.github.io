// Yhteiset apufunktiot kaikille OT4-sivuille.

// Hakee JSON-datan osoitteesta. Heittää virheen, jos vastaus ei ole kunnossa (esim. 404).
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Palvelin vastasi koodilla " + response.status);
  }
  return response.json();
}

// Näyttää tilaviestin (lataus tai virhe) tai piilottaa sen, kun viesti on tyhjä.
function setStatus(text, isError) {
  const status = document.getElementById("status");
  status.textContent = text;
  status.hidden = text === "";
  status.classList.toggle("error", Boolean(isError));
}

// Muuttaa ISO-aikaleiman suomalaiseen muotoon Suomen aikavyöhykkeellä.
// Esim. "2026-12-18T13:00:00Z" -> "pe 18.12.2026 klo 15.00"
function formatDateTime(iso) {
  return new Date(iso).toLocaleString("fi-FI", {
    timeZone: "Europe/Helsinki",
    weekday: "short",
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Pelkkä kellonaika, esim. "15.00"
function formatTime(iso) {
  return new Date(iso).toLocaleTimeString("fi-FI", {
    timeZone: "Europe/Helsinki",
    hour: "2-digit",
    minute: "2-digit",
  });
}
