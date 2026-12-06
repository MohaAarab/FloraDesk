import { state } from "./state.js";
import { addPlant, getPlant, getPlants, updatePlant, deletePlant } from "./inventory.js";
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
import { getCoordinates, getWeather, getWeatherAdvice } from "./weather.js";
import { filterPlants, searchPlants, sortPlants } from "./filters.js";
import { calculateTotalPages, paginatePlants } from "./pagination.js";
import {
  savePlants,
  loadPlants,
  saveCity,
  loadCity
} from "./storage.js";


async function init() {
  renderDate()
  try {
    await loadInventory();
  } catch (error) {
    console.error(error.message);
  }

  try {
    state.city = loadCity();
    city.value= state.city
    await handleWeatherSearch(state.city);
  } catch (error) {
    console.error(error.message);
  }
}

const add_btn = document.querySelector("#btn-add-plant");
add_btn.addEventListener("click", () => {
  handleAddPlant()
  refreshInventory()
});

const close_btn = document.querySelector("#btn-close-plant-dialog");
close_btn.addEventListener("click", () => closePlantModal());

const cancel_btn = document.querySelector("#btn-cancel-plant");
cancel_btn.addEventListener("click", () => closePlantModal());

function handleFormSubmit(event) {
  event.preventDefault();
  const save_btn = document.querySelector("#btn-save-plant")
  if (save_btn.disabled) return
  
  const data = getFormData();
  const errors = validateForm(data);
  

  displayFormErrors(errors);
  hideFormError()
  if (Object.keys(errors).length > 0) {
    return;
  }
  save_btn.disabled = true
  hideError();
  hideSuccess();

  try {
    const isEditing = state.editingId !== null;

    if (isEditing) {
      updatePlant(state.editingId, data);
    } else {
       addPlant(data);
    }

     refreshInventory();

    state.editingId = null;
    event.target.reset();
    closePlantModal();

    showSuccess(isEditing ? "Plante modifiée avec succès." : "Plante ajoutée avec succès.");
  } catch (error) {
    showFormError(error.message);
    console.error(error);
  } finally {
    save_btn.disabled = false
  }
}

const dialog = document.querySelector("#plant-dialog");
dialog.addEventListener("submit", (event) => handleFormSubmit(event));

const form = document.querySelector("#plant-form");

function handleAddPlant() {
  state.editingId = null;
  form.reset();
  displayFormErrors({});
  hideFormError()
  setModalTitle("Ajouter une plante")
  openPlantModal();
}

function handleEditPlant(id) {
  hideError();
  try {
    const plant =  getPlant(id);

    state.editingId = id;

    displayFormErrors({});
    fillPlantForm(plant);
    hideFormError()
    setModalTitle("Modifier une plante")
    openPlantModal();
  } catch (error) {
    showError(error.message);
    console.error(error);
  }
}

function handleDeletePlant(id) {
  const confirmed = confirm(
    "Voulez-vous vraiment supprimer cette plante ?"
  );

  if (!confirmed) return;

  hideError();
  hideSuccess();

  try {
     deletePlant(id);
     refreshInventory();

    showSuccess("Plante supprimée avec succès.");

  } catch (error) {
    showError(error.message);
    console.error(error);
  }
}

document.querySelector("#plant-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "edit") {
    handleEditPlant(id);
  }

  if (action === "delete") {
    handleDeletePlant(id);
  }
});


async function loadInventory() {
  hideError();
  showLoading();

  try {
    state.plants =loadPlants() ?? await getPlants();
    refreshInventory();
  } catch (error) {
    showError(error.message);
    throw error;
  } finally {
    hideLoading();
  }
}

function refreshInventory() {
  savePlants(state.plants);

  applyFilters();

  const kpis = calculateKpis(state.plants);
  renderKpis(kpis);
}




async function handleWeatherSearch(city) {
  const c = city.trim();
  if (!c) return;
  hideWeatherError();
  showWeatherLoading();
  try {
    const cord = await getCoordinates(c);
    const lat = cord.latitude;
    const long = cord.longitude;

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

const city = document.querySelector("#weather-city");
city.addEventListener("keydown", async (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  const value = event.target.value.trim();
  if (!value) return;

  try {
    await handleWeatherSearch(value);
  } catch (error) {
    console.error(error.message);
  }
});

const search_btn = document.querySelector("#search-btn");

search_btn.addEventListener("click", async (event) => {
  event.preventDefault();
  const value = city.value.trim();
  if (!value) return;

  try {
    await handleWeatherSearch(value);
  } catch (error) {
    console.error(error.message);
  }
});

function applyFilters() {
  let plants = state.plants;

  plants = searchPlants(plants, state.search);
  plants = filterPlants(plants, state.category);
  plants = sortPlants(plants, state.sort);

  const totalItems = plants.length;
  const totalPages = calculateTotalPages(totalItems, state.perPage);

  state.currentPage = Math.max(1, Math.min(state.currentPage, totalPages));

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

const search = document.querySelector("#search-input");
search.addEventListener("input", (event) => {
  state.search = event.target.value;
  state.currentPage = 1
  applyFilters();
});
const category = document.querySelector("#category-filter");
category.addEventListener("change", (event) => {
  state.category = event.target.value;
  state.currentPage = 1
  applyFilters();
});
const sort = document.querySelector("#sort-select");
sort.addEventListener("change", (event) => {
  state.sort = event.target.value;
  state.currentPage = 1
  applyFilters();
});

const retry_inventory = document.querySelector("#inventory-retry");
retry_inventory.addEventListener("click", async () => {
  try {
    await loadInventory();
  } catch (error) {
    console.error(error.message);
  }
});

const retry_weather = document.querySelector("#weather-retry");
retry_weather.addEventListener("click", async () => {
  await handleWeatherSearch(city.value);
});

form.addEventListener("input", event => {
  const field = event.target.name
  const errorElement = document.querySelector(`[data-error="${field}"]`);
  const data = getFormData()
  const validation = validateForm(data)
  if (errorElement) {
    if (validation[field]) {
      errorElement.textContent = validation[field]
      event.target.setAttribute("aria-invalid", "true")
    } else {
      errorElement.textContent = ""
      event.target.setAttribute("aria-invalid", "false")
    }
  }
  
})

const next_btn = document.querySelector("#btn-next-page")
next_btn.addEventListener("click", () => {
  if (next_btn.disabled) return
  state.currentPage++
  applyFilters()
})

const prev_btn = document.querySelector("#btn-prev-page")
prev_btn.addEventListener("click", () => {
  if (state.currentPage <= 1) return
  state.currentPage--
  applyFilters()
})





init();
