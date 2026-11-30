import { state } from "./state.js";
import { getPlants } from "./inventory.js";

async function init() {
    try {
        state.plants = await getPlants();

        console.log(state.plants);
        console.log(state.plants.length);
    } catch (error) {
        console.error(error.message);
    }
}

init();