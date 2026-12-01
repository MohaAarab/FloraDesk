export async function getPlants() {
    const response = await fetch("http://localhost:3000/plants");

    if (!response.ok) {
        throw new Error("Impossible de charger les plantes.");
    }

    const data = await response.json();

    return data;
}

export async function addPlant(plant) {
  
}