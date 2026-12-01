async function showConfiguredCity() {

  const weatherDisplay = document.getElementById("weather");

  weatherDisplay.textContent = "Chargement…";
  weatherDisplay.classList.add("is-loading");

  try {

    const response = await fetch("./conf.json");
    const config = await response.json();
    const city = encodeURIComponent(config.city);
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&countryCode=FR`;
    const searchResponse = await fetch(url);
    const search = await searchResponse.json();
    const location = search.results[0];
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m&timezone=auto`;
    const weatherResponse = await fetch(weatherUrl);
    const weather = await weatherResponse.json();

    console.log(weather.current.temperature_2m);

    const temperature = weather.current.temperature_2m;

    document.getElementById("city").textContent = location.name;
    weatherDisplay.textContent = `${temperature.toLocaleString("fr-FR")} °C`;

  } catch (error) {
    console.error(error);
    weatherDisplay.textContent = "____ °C";

  } finally {
    weatherDisplay.classList.remove("is-loading");
  }

}

showConfiguredCity();
setInterval(showConfiguredCity, 60 * 60 * 1000);

function updateClock() {
  const time = new Date().toLocaleTimeString("fr-FR", {
    timeZone: "Europe/Paris",
    hour: "2-digit",
    minute: "2-digit"
  });

  document.getElementById("clock").textContent = time;
}

function updateDate() {
  const date = new Date().toLocaleDateString("fr-FR", {
    timeZone: "Europe/Paris",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  document.getElementById("date").textContent = date;
}

function scheduleMidnightDateUpdate() {
  const now = new Date();
  const nextMidnight = new Date(now);
  nextMidnight.setDate(now.getDate() + 1);
  nextMidnight.setHours(0, 0, 0, 0);

  const delay = nextMidnight - now;

  setTimeout(() => {
    updateDate();
    scheduleMidnightDateUpdate();
  }, delay);
}

function scheduleClockUpdate() {
  const now = new Date();
  const nextMinute = new Date(now);
  nextMinute.setSeconds(0, 0);
  nextMinute.setMinutes(now.getMinutes() + 1);

  const delay = nextMinute - now;

  setTimeout(() => {
    updateClock();
    scheduleClockUpdate();
  }, delay);
}

updateClock();
scheduleClockUpdate();

updateDate();
scheduleMidnightDateUpdate();
