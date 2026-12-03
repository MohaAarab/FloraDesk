export function renderPlants(plants, totalItems = plants.length) {
  const grid = document.querySelector("#plant-grid");
  const template = document.querySelector("#plant-card-template");
  const empty = document.querySelector("#inventory-empty");
  const inv_count = document.querySelector("#inventory-count");

  grid.innerHTML = "";

  inv_count.textContent = `${totalItems} ${totalItems > 1 ? "références" : "référence"}`;
  if (plants.length === 0) {
    empty.classList.remove("hidden")
    return
  
  }

  empty.classList.add("hidden")
  
  plants.forEach((plant) => {
    const card = template.content.cloneNode(true);

    const image = card.querySelector('[data-field="image"]');

    image.src = plant.image || "src/assets/imgs/notfound.png";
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
  form.showModal();
}
export function closePlantModal() {
  const form = document.querySelector("#plant-dialog");
  form.close();
}

export function getFormData() {
  const plantName = document.querySelector("#plant-name");
  const scientificName = document.querySelector("#plant-scientific-name");
  const plantCategory = document.querySelector("#plant-category");
  const plantExposition = document.querySelector("#plant-exposition");
  const plantWatering = document.querySelector("#plant-watering");
  const plantQuantity = document.querySelector("#plant-quantity");
  const price = document.querySelector("#plant-price");
  const img = document.querySelector("#plant-image");

  return {
    name: plantName.value,
    scientificName: scientificName.value,
    category: plantCategory.value,
    exposition: plantExposition.value,
    watering: plantWatering.value,
    quantity: plantQuantity.value,
    price: price.value,
    image: img.value,
  };
}

export function displayFormErrors(errors) {
  document.querySelectorAll("[data-error]").forEach((element) => {
    
    const fieldName = element.dataset.error

    element.textContent = errors[fieldName] || "";

    const input = document.querySelector(`[name = "${fieldName}"]`)

    if (input) errors[fieldName] ? input.setAttribute("aria-invalid", "true") : input.setAttribute("aria-invalid", "false")
  });
}

export function fillPlantForm(plant) {
  document.querySelector("#plant-name").value = plant.name;
  document.querySelector("#plant-scientific-name").value = plant.scientificName;
  document.querySelector("#plant-category").value = plant.category;
  document.querySelector("#plant-exposition").value = plant.exposition;
  document.querySelector("#plant-watering").value = plant.watering;
  document.querySelector("#plant-quantity").value = plant.quantity;
  document.querySelector("#plant-price").value = plant.price;
  document.querySelector("#plant-image").value = plant.image;
}

export function renderKpis(kpis) {
  const kpi_references = document.querySelector("#kpi-references");
  const kpi_quantity = document.querySelector("#kpi-quantity");
  const kpi_value = document.querySelector("#kpi-value");
  const kpi_critical = document.querySelector("#kpi-critical");

  kpi_references.textContent = kpis.references;
  kpi_critical.textContent = kpis.criticalStock;
  kpi_quantity.textContent = kpis.totalStock;
  // kpi_value.textContent = kpis.inventoryValue.toLocalString() + " DH"
  kpi_value.textContent = kpis.inventoryValue.toLocaleString() + " DH";
}

export function renderWeather(weather, advice) {
  const temp = document.querySelector("#weather-temperature");
  const wind = document.querySelector("#weather-wind");
  const prec = document.querySelector("#weather-precipitation");
  const adv = document.querySelector("#weather-advice");

  temp.textContent = weather.temperature_2m + " °C";
  wind.textContent = weather.wind_speed_10m + " km/h";
  prec.textContent = weather.precipitation + " mm";
  adv.textContent = advice;
}

export function showLoading() {
  const loading = document.querySelector("#inventory-loading")
  loading.classList.remove("hidden")
}
export function hideLoading() {
  const loading = document.querySelector("#inventory-loading")
  loading.classList.add("hidden")
}

export function showError(message) {
  const error = document.querySelector("#inventory-error")
  const error_msg = document.querySelector("#inventory-error-message")

  error_msg.textContent = message
  error.classList.remove("hidden")
}
export function hideError() {
  const error = document.querySelector("#inventory-error")
  const error_msg = document.querySelector("#inventory-error-message")

  error_msg.textContent =""
  error.classList.add("hidden")
}

export function showWeatherLoading() {
  const loading = document.querySelector("#weather-loading")
  loading.classList.remove("hidden")
}

export function hideWeatherLoading() {
  const loading = document.querySelector("#weather-loading")
  loading.classList.add("hidden")
}

export function showWeatherError(message) {
  const error = document.querySelector("#weather-error")
  const error_msg = document.querySelector("#weather-error-message")

  error_msg.textContent = message
  error.classList.remove("hidden")
}
export function hideWeatherError() {
  const error = document.querySelector("#weather-error")
  const error_msg = document.querySelector("#weather-error-message")

  error_msg.textContent =""
  error.classList.add("hidden")
}


let timer = null
export function showSuccess(message) {
  clearTimeout(timer)
  const success_msg = document.querySelector("#inventory-feedback")

  success_msg.textContent = message
  success_msg.classList.remove("hidden")
  timer = setTimeout(hideSuccess,3000)

}
export function hideSuccess() {
  const success_msg = document.querySelector("#inventory-feedback")

  success_msg.textContent = ""
  success_msg.classList.add("hidden")
}

export function showFormError(message) {
  const error = document.querySelector("#form-error")

  error.textContent = message
  
}
export function hideFormError() {
  const error = document.querySelector("#form-error")

  error.textContent = ""
  
}

export function renderDate() {
  const date = document.querySelector("#current-date")
  const current_date = new Date().toLocaleDateString("fr-FR")
  date.textContent = current_date
}

export function setModalTitle(title) {
  const dialog_title = document.querySelector("#plant-dialog-title")
  dialog_title.textContent = title
}


export function renderPagination(currentPage, totalPages, totalItems, perPage) {
  const pagination = document.querySelector("#pagination");
  const prev = document.querySelector("#btn-prev-page");
  const next = document.querySelector("#btn-next-page");
  const pageInfo = document.querySelector("#page-info");
  const paginationInfo = document.querySelector("#pagination-info");

  if (totalItems === 0) {
    pagination.classList.add("hidden");
    return;
  }

  pagination.classList.remove("hidden");

  const start = (currentPage - 1) * perPage + 1;
  const end = Math.min(currentPage * perPage, totalItems);

  pageInfo.textContent = `Page ${currentPage} / ${totalPages}`;

  paginationInfo.textContent = `Affichage de ${start} à ${end} sur ${totalItems} plantes`;

  prev.disabled = currentPage === 1;
  next.disabled = currentPage === totalPages;
}