import { state } from "./state.js";
import {
  addPlant,
  getPlant,
  getPlants,
  updatePlant,
  deletePlant
} from "./inventory.js";
import {
  renderPlants,
  openPlantModal,
  closePlantModal,
  displayFormErrors,
  getFormData,
  fillPlantForm,
  renderKpis,
  renderWeather,
  showLoading,
  hideLoading,
  showError,
  hideError,
  showWeatherLoading,
  hideWeatherLoading,
  hideWeatherError,
  showWeatherError,
  showSuccess,
  hideSuccess,
  showFormError,
  hideFormError,
  renderDate,
  setModalTitle,
  renderPagination
} from "./ui.js";
import { validateForm } from "./validation.js";
import { calculateKpis } from "./kpis.js";
import {
  getCoordinates,
  getWeather,
  getWeatherAdvice
} from "./weather.js";
import {
  filterPlants,
  searchPlants,
  sortPlants
} from "./filters.js";
import {
  calculateTotalPages,
  paginatePlants
} from "./pagination.js";
import {
  savePlants,
  loadPlants,
  saveCity,
  loadCity
} from "./storage.js";


// Sélecteurs DOM

const form = document.querySelector("#plant-form");
const plantGrid = document.querySelector("#plant-grid");

const addBtn = document.querySelector("#btn-add-plant");
const closeBtn = document.querySelector("#btn-close-plant-dialog");
const cancelBtn = document.querySelector("#btn-cancel-plant");
const saveBtn = document.querySelector("#btn-save-plant");

const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort-select");

const cityInput = document.querySelector("#weather-city");
const searchBtn = document.querySelector("#search-btn");

const retryInventory = document.querySelector("#inventory-retry");
const retryWeather = document.querySelector("#weather-retry");

const nextBtn = document.querySelector("#btn-next-page");
const prevBtn = document.querySelector("#btn-prev-page");

const deleteDialog = document.querySelector("#delete-dialog");
const cancelDelete = document.querySelector("#cancel-delete");
const confirmDelete = document.querySelector("#confirm-delete");
const deletePlantName = document.querySelector("#delete-plant-name");

let plantToDelete = null;

// Initialisation
async function init() {
  renderDate();

  try {
    await loadInventory();
  } catch (error) {
    console.error(error.message);
  }

  try {
    state.city = loadCity() ?? "Safi";
    cityInput.value = state.city;

    await handleWeatherSearch(state.city);
  } catch (error) {
    console.error(error.message);
  }
}


// Chargement initial
async function loadInventory() {
  hideError();
  showLoading();

  try {
    state.plants = loadPlants() ?? await getPlants();

    refreshInventory();
  } catch (error) {
    showError(error.message);
    throw error;
  } finally {
    hideLoading();
  }
}

// Actualisation inventaire
function refreshInventory() {
  savePlants(state.plants);

  applyFilters();

  const kpis = calculateKpis(state.plants);
  renderKpis(kpis);
}

// Recherche et filtres
function applyFilters() {
  let plants = [...state.plants];

  plants = searchPlants(plants, state.search);
  plants = filterPlants(plants, state.category);
  plants = sortPlants(plants, state.sort);

  const totalItems = plants.length;
  const totalPages = calculateTotalPages(
    totalItems,
    state.perPage
  );

  // Limites pagination

  state.currentPage = Math.max(
    1,
    Math.min(state.currentPage, totalPages)
  );

  const paginatedPlants = paginatePlants(
    plants,
    state.currentPage,
    state.perPage
  );

  renderPlants(paginatedPlants, totalItems);

  renderPagination(
    state.currentPage,
    totalPages,
    totalItems,
    state.perPage
  );
}

// Ajout plante
function handleAddPlant() {
  state.editingId = null;

  form.reset();
  displayFormErrors({});
  hideFormError();

  setModalTitle("Ajouter une plante");
  openPlantModal();
}

// Modification plante
function handleEditPlant(id) {
  hideError();

  try {
    const plant = getPlant(id);

    state.editingId = id;

    displayFormErrors({});
    fillPlantForm(plant);
    hideFormError();

    setModalTitle("Modifier une plante");
    openPlantModal();
  } catch (error) {
    showError(error.message);
    console.error(error);
  }
}

// Soumission formulaire
function handleFormSubmit(event) {
  event.preventDefault();

  if (saveBtn.disabled) return;

  const data = getFormData();
  const errors = validateForm(data);

  displayFormErrors(errors);
  hideFormError();

  if (Object.keys(errors).length > 0) return;

  saveBtn.disabled = true;

  hideError();
  hideSuccess();

  try {
    const isEditing = state.editingId !== null;

    // Choix opération

    if (isEditing) {
      updatePlant(state.editingId, data);
    } else {
      addPlant(data);
    }

    refreshInventory();

    state.editingId = null;

    form.reset();
    closePlantModal();

    showSuccess(
      isEditing
        ? "Plante modifiée avec succès."
        : "Plante ajoutée avec succès."
    );
  } catch (error) {
    showFormError(error.message);
    console.error(error);
  } finally {
    saveBtn.disabled = false;
  }
}

// Validation dynamique
function handleFormInput(event) {
  const field = event.target.name;

  const errorElement = document.querySelector(
    `[data-error="${field}"]`
  );

  if (!errorElement) return;

  const data = getFormData();
  const errors = validateForm(data);

  if (errors[field]) {
    errorElement.textContent = errors[field];
    event.target.setAttribute("aria-invalid", "true");
  } else {
    errorElement.textContent = "";
    event.target.setAttribute("aria-invalid", "false");
  }
}

// Modale suppression
function handleDeletePlant(id) {
  try {
    const plant = getPlant(id);

    plantToDelete = id;
    deletePlantName.textContent = plant.name;

    deleteDialog.showModal();
  } catch (error) {
    showError(error.message);
  }
}

// Confirmation suppression
function handleConfirmDelete() {
  if (plantToDelete === null) return;

  hideError();
  hideSuccess();

  try {
    deletePlant(plantToDelete);

    refreshInventory();
    deleteDialog.close();

    showSuccess("Plante supprimée avec succès.");
  } catch (error) {
    deleteDialog.close();
    showError(error.message);
  }
}

// Délégation événements
function handleGridClick(event) {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "edit") {
    handleEditPlant(id);
  }

  if (action === "delete") {
    handleDeletePlant(id);
  }
}

// Recherche météo
async function handleWeatherSearch(city) {
  const c = city.trim();

  if (!c) return;

  hideWeatherError();
  showWeatherLoading();

  try {
    const coordinates = await getCoordinates(c);

    const lat = coordinates.latitude;
    const long = coordinates.longitude;

    const weather = await getWeather(lat, long);
    const advice = getWeatherAdvice(weather);

    renderWeather(weather, advice);

    state.city = c;
    saveCity(state.city);
  } catch (error) {
    showWeatherError(error.message);
  } finally {
    hideWeatherLoading();
  }
}

// Événements formulaire
addBtn.addEventListener("click", handleAddPlant);

closeBtn.addEventListener("click", closePlantModal);

cancelBtn.addEventListener("click", closePlantModal);

form.addEventListener("submit", handleFormSubmit);

form.addEventListener("input", handleFormInput);

// Événements suppression
cancelDelete.addEventListener("click", () => {
  deleteDialog.close();
});

confirmDelete.addEventListener("click", handleConfirmDelete);

deleteDialog.addEventListener("close", () => {
  plantToDelete = null;
});

// Événements inventaire
plantGrid.addEventListener("click", handleGridClick);

retryInventory.addEventListener("click", async () => {
  try {
    await loadInventory();
  } catch (error) {
    console.error(error.message);
  }
});

// Événements filtres
searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  state.currentPage = 1;

  applyFilters();
});

categoryFilter.addEventListener("change", (event) => {
  state.category = event.target.value;
  state.currentPage = 1;

  applyFilters();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  state.currentPage = 1;

  applyFilters();
});

// Événements pagination
nextBtn.addEventListener("click", () => {
  if (nextBtn.disabled) return;

  state.currentPage++;
  applyFilters();
});

prevBtn.addEventListener("click", () => {
  if (state.currentPage <= 1) return;

  state.currentPage--;
  applyFilters();
});

// Événements météo
cityInput.addEventListener("keydown", async (event) => {
  if (event.key !== "Enter") return;

  event.preventDefault();

  await handleWeatherSearch(cityInput.value);
});

searchBtn.addEventListener("click", async (event) => {
  event.preventDefault();

  await handleWeatherSearch(cityInput.value);
});

retryWeather.addEventListener("click", async () => {
  await handleWeatherSearch(cityInput.value);
});

// Démarrage
init();
