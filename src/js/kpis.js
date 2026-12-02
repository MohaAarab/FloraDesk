export function calculateKpis(plants) {
  const references = plants.length;

  // const types = [];
  
  // plants.forEach(plant => {
  //   if (!types.includes(plant.type)) {
  //     types.push(plant.type);
  //   }
  // });
  
  // const references = types.length;

  const totalStock = plants.reduce((total, plant) => {
    return total + plant.quantity;
  }, 0);

  const inventoryValue = plants.reduce((total, plant) => {
    return total + (plant.quantity * plant.price);
  }, 0);

  return {
    references,
    totalStock,
    inventoryValue
  };
}

