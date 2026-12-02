export async function getCoordinates(city) {
  const name = city.trim();
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`;

  try {
    const response = await fetch(url);

    if (!response.ok) throw new Error("problem lore to chargement");

    const data = await response.json();
    if (!data.results || data.results.length === 0) throw new Error("Ville introuvable.");

    return data.results[0];
  } catch (error) {
    throw error;
  }
}

export async function getWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`;

  try {
    const response = await fetch(url);

    if (!response.ok) throw new Error("problem lore to chargement");

    const data = await response.json();

    return data.current;
  } catch (error) {
    throw error;
  }
}

export function getWeatherAdvice(weather) {
  const temperature = weather.temperature_2m;
  const wind_speed = weather.wind_speed_10m;
  const precipitation = weather.precipitation;

  if (wind_speed >= 40) return "Mettre les plantes fragiles à l'abri";
  else if (temperature >= 30) return "Augmenter la fréquence d'arrosage";
  else if (temperature <= 5) return "Protéger les plantes du froid";
  else if (precipitation > 0) return "Réduire l'arrosage des plantes extérieures";
  else return "Conditions favorables, arrosage habituel";
}


