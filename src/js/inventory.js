export async function getPlants() {
    const response = await fetch("http://localhost:3000/plants");

    if (!response.ok) {
        throw new Error("Impossible de charger les plantes.");
    }

    const data = await response.json();

    return data;
}

export async function addPlant(plant) {
  const response = await fetch("http://localhost:3000/plants", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      ...plant,
      quantity: Number(plant.quantity),
      price: Number(plant.price.replace(",",".").trim())
    })
  });

  if (!response.ok) {
    throw new Error("Impossible d'ajouter la plante.");
  }

  const data = await response.json();
  return data;
}

export async function updatePlant(id, plant) {
  const response = await fetch(`http://localhost:3000/plants/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      ...plant,
      quantity: Number(plant.quantity),
      price: Number(plant.price.replace(",",".").trim())
    })
  });

  if (!response.ok) {
    throw new Error("Impossible de modifier la plante.");
  }

  return await response.json();
}

export async function getPlant(id) {
  const response = await fetch(`http://localhost:3000/plants/${id}`);

  if (!response.ok) {
    throw new Error("Plante introuvable.");
  }

  return await response.json();
}

export async function deletePlant(id) {
  const response = await fetch(`http://localhost:3000/plants/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Impossible de supprimer la plante.");
  }
}