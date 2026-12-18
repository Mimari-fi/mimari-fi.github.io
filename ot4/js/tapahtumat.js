// Tapahtumat: haetaan Malmitalon (tprek:8740) tulevat tapahtumat Linked Events -rajapinnasta.

const EVENTS_URL =
  "https://api.hel.fi/linkedevents/v1/event/?location=tprek:8740&start=today&sort=start_time&page_size=12&format=json";

// Osa tapahtumista on näyttelyitä, joilla on vain päivämäärä ilman kellonaikaa
function formatEventTime(start, end) {
  if (start.length === 10) {
    const from = new Date(start + "T12:00:00").toLocaleDateString("fi-FI");
    const to = end ? " – " + new Date(end.slice(0, 10) + "T12:00:00").toLocaleDateString("fi-FI") : "";
    return from + to;
  }
  return formatDateTime(start);
}

async function showEvents() {
  try {
    const data = await getJson(EVENTS_URL);
    const list = document.getElementById("events");

    // Tapahtumat ovat taulukossa data.data, yhteismäärä on data.meta.count
    for (const event of data.data) {
      const li = document.createElement("li");
      li.className = "event";

      // Kuva on taulukossa images, kaikilla tapahtumilla sitä ei ole
      if (event.images.length > 0) {
        const img = document.createElement("img");
        img.src = event.images[0].url;
        img.alt = "";
        img.loading = "lazy";
        li.appendChild(img);
      }

      const body = document.createElement("div");

      // Nimi ja kuvaus ovat kieliversioina: name.fi, name.sv, name.en
      const title = document.createElement("h2");
      title.textContent = event.name.fi || event.name.en || "Nimetön tapahtuma";
      body.appendChild(title);

      const time = document.createElement("p");
      time.className = "event-time";
      time.textContent = formatEventTime(event.start_time, event.end_time);
      body.appendChild(time);

      if (event.short_description && event.short_description.fi) {
        const text = document.createElement("p");
        text.textContent = event.short_description.fi;
        body.appendChild(text);
      }

      // Hinta tai maksuttomuus on taulukossa offers
      if (event.offers.length > 0) {
        const offer = event.offers[0];
        const price = document.createElement("p");
        price.className = "event-price";
        if (offer.is_free) {
          price.textContent = "Vapaa pääsy";
        } else {
          price.textContent = offer.price && offer.price.fi ? "Hinta: " + offer.price.fi : "Maksullinen";
        }
        body.appendChild(price);

        if (offer.info_url && offer.info_url.fi) {
          const link = document.createElement("a");
          link.href = offer.info_url.fi;
          link.textContent = "Liput ja lisätiedot";
          body.appendChild(link);
        }
      }

      li.appendChild(body);
      list.appendChild(li);
    }

    setStatus("");
    const info = document.createElement("p");
    info.textContent = "Näytetään " + data.data.length + " seuraavaa tapahtumaa, tulevia on yhteensä " + data.meta.count + ".";
    list.before(info);
  } catch (error) {
    setStatus("Tapahtumien haku epäonnistui: " + error.message, true);
  }
}

showEvents();
