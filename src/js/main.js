import { state } from "./state.js";
import { getPlants } from "./inventory.js";
import { renderPlants,openPlantModal,closePlantModal } from "./ui.js";

async function init() {
    try {
        state.plants = await getPlants();

        state.plants = await getPlants();
        renderPlants(state.plants);
        console.log(state.plants);
        console.log(state.plants.length);
    } catch (error) {
        console.error(error.message);
    }
}

init();



const add_btn = document.querySelector("#btn-add-plant")
add_btn.addEventListener("click", () => openPlantModal())

const close_btn = document.querySelector("#btn-close-plant-dialog");
close_btn.addEventListener('click', ()=> closePlantModal())

const cancel_btn = document.querySelector("#btn-cancel-plant");
cancel_btn.addEventListener('click', () => closePlantModal())





