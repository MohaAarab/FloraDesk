
export function savePlants(plants) {
  localStorage.setItem("plants", JSON.stringify(plants));
}

export function loadPlants() {
  const data = localStorage.getItem("plants");

  return data ? JSON.parse(data) : null;
}

export function saveCity(city) {
  localStorage.setItem("city", city);
}

export function loadCity() {
  return localStorage.getItem("city");
}