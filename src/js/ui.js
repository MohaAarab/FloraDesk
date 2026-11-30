
export function renderPlants(plants) {
    const grid = document.querySelector("#plant-grid");
    const template = document.querySelector("#plant-card-template");

    grid.innerHTML = "";

    plants.forEach((plant) => {
        const card = template.content.cloneNode(true);

        const image = card.querySelector('[data-field="image"]');

        image.src = plant.image;
        image.alt = plant.name;

        card.querySelector('[data-field="name"]').textContent = plant.name;

        card.querySelector('[data-field="scientificName"]').textContent = plant.scientificName;

        card.querySelector('[data-field="category"]').textContent = plant.category;

        card.querySelector('[data-field="exposition"]').textContent = plant.exposition;

        card.querySelector('[data-field="watering"]').textContent = plant.watering;

        card.querySelector('[data-field="quantity"]').textContent = `${plant.quantity} unités`;

        card.querySelector('[data-field="price"]').textContent = `${plant.price} DH`;

        const critical = card.querySelector('[data-field="critical"]');

        if (plant.quantity <= 5) {
            critical.classList.remove("hidden");
        }

        card.querySelector('[data-action="edit"]').dataset.id = plant.id;

        card.querySelector('[data-action="delete"]').dataset.id = plant.id;

        grid.appendChild(card);
    });
}

export function openPlantModal() {
  const form = document.querySelector("#plant-dialog");
  form.showModal()
}
export function closePlantModal() {
  const form = document.querySelector("#plant-dialog");
  form.close()
}