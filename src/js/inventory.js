import { state } from "./state.js";

export async function getPlants() {
  const response = await fetch("./data/plants.json");

  if (!response.ok) {
    throw new Error("Impossible de charger les plantes.");
  }

  const data = await response.json();

  return data.plants;
}

export function addPlant(plant) {
  const newPlant = {
    ...plant,
    id: crypto.randomUUID(),
    quantity: Number(plant.quantity),
    price: Number(plant.price.replace(",", ".").trim())
  };

  state.plants.push(newPlant);

  return newPlant;
}

export function updatePlant(id, plant) {
  const existingPlant = getPlant(id);

  Object.assign(existingPlant, {
    ...plant,
    id: existingPlant.id,
    quantity: Number(plant.quantity),
    price: Number(plant.price.replace(",", ".").trim())
  });

  return existingPlant;
}

export function getPlant(id) {
  const plant = state.plants.find(p => p.id === id);

  if (!plant) {
    throw new Error("Plante introuvable.");
  }

  return plant;
}


export function deletePlant(id) {
  getPlant(id);

  state.plants = state.plants.filter(p => p.id !== id);
}
