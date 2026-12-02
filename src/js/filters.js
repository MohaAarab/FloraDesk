export function searchPlants(plants, query) {
  const q = query.toLowerCase().trim()
  if (q.length === 0) return plants
  
  const filtred = plants.filter(plant => plant.name.toLowerCase().includes(q)|| plant.scientificName.toLowerCase().includes(q))

    return filtred
}


export function filterPlants(plants, category) {
  if (category === "all") {return plants;}
  
  const filtred = plants.filter(plant => plant.category.toLowerCase() === category.toLowerCase())
   
  return filtred

}

export function sortPlants(plants, sort) {
  const copy = [...plants]

  if(sort === "name-asc") copy.sort((a,b)=>a.name.localeCompare(b.name))
    else if(sort === "name-desc") copy.sort((a,b)=>b.name.localeCompare(a.name))
      else if(sort === "price-asc") copy.sort((a,b)=>a.price-b.price)
        else if(sort === "price-desc") copy.sort((a,b)=>b.price-a.price)
          else if(sort === "quantity-asc") copy.sort((a,b)=>a.quantity-b.quantity)
            else if(sort === "quantity-desc") copy.sort((a,b)=>b.quantity-a.quantity)
  return copy
}