import { state } from "./state.js";
import { addPlant, getPlant, getPlants, updatePlant, deletePlant } from "./inventory.js";
import { renderPlants, openPlantModal, closePlantModal, displayFormErrors, getFormData, fillPlantForm, renderKpis } from "./ui.js";
import { validateForm } from "./validation.js";
import { calculateKpis } from "./kpis.js";

async function init() {
  try {
    await refreshInventory();
  } catch (error) {
    console.error(error.message);
  }
}

init();

const add_btn = document.querySelector("#btn-add-plant");
add_btn.addEventListener("click", () => handleAddPlant());

const close_btn = document.querySelector("#btn-close-plant-dialog");
close_btn.addEventListener("click", () => closePlantModal());

const cancel_btn = document.querySelector("#btn-cancel-plant");
cancel_btn.addEventListener("click", () => closePlantModal());

async function handleFormSubmit(event) {
  event.preventDefault();

  const data = getFormData();
  const errors = validateForm(data);

  displayFormErrors(errors);

  if (Object.keys(errors).length > 0) {
    return;
  }

  try {
    if (state.editingId !== null) {
      await updatePlant(state.editingId, data);
    } else {
      await addPlant(data);
    }
    await refreshInventory();
    state.editingId = null;

    event.target.reset();
    closePlantModal();
  } catch (error) {
    console.error(error);
  }
}


const dialog = document.querySelector("#plant-dialog");
dialog.addEventListener("submit", (event) => handleFormSubmit(event));


const form = document.querySelector("#plant-form");

function handleAddPlant() {
  state.editingId = null
  form.reset()
  displayFormErrors({})
  openPlantModal() 
} 

async function handleEditPlant(id) {
  try {
    const plant = await getPlant(id);

    state.editingId = id;

    displayFormErrors({});
    fillPlantForm(plant);
    openPlantModal();
  } catch (error) {
    console.error(error);
  }
}

async function handleDeletePlant(id) {
  const confirmed = confirm("Voulez-vous vraiment supprimer cette plante ?");

  if (!confirmed) {
    return;
  }

  try {
    await deletePlant(id);
    await refreshInventory();
  } catch (error) {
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

async function refreshInventory() {
  state.plants = await getPlants();
  renderPlants(state.plants);
  const kpis = calculateKpis(state.plants);
  renderKpis(kpis);
}
