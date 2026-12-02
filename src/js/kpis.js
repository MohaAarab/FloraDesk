export function calculateKpis(plants) {
  const references = plants.length;

  const criticalStock = plants.filter(plant => plant.quantity <= 5).length;
  

  const totalStock = plants.reduce((total, plant) => {
    return total + plant.quantity;
  }, 0);

  const inventoryValue = plants.reduce((total, plant) => {
    return total + (plant.quantity * plant.price);
  }, 0);

  return {
    references,
    criticalStock,
    totalStock,
    inventoryValue
  };
}

