import { state } from "./state.js";
import { addPlant, getPlants } from "./inventory.js";
import { renderPlants, openPlantModal, closePlantModal, displayFormErrors, getFormData } from "./ui.js";
import { validateForm } from "./validation.js";

async function init() {
  try {
    state.plants = await getPlants();

    state.plants = await getPlants();
    renderPlants(state.plants);
  } catch (error) {
    console.error(error.message);
  }
}

init();

const add_btn = document.querySelector("#btn-add-plant");
add_btn.addEventListener("click", () => openPlantModal());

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
    await addPlant(data);

    state.plants = await getPlants();

    renderPlants(state.plants);

    event.target.reset();

    closePlantModal();

  } catch (error) {
    console.error(error);
  }
}

const dialog = document.querySelector("#plant-dialog");
dialog.addEventListener("submit", event =>  handleFormSubmit(event))