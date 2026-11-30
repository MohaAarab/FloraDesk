import { state } from "./state.js";
import { getPlants } from "./inventory.js";
import { renderPlants } from "./ui.js";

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
