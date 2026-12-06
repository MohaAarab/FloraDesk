export function calculateTotalPages(totalItems, perPage) {
  return Math.ceil(totalItems/perPage)
}

export function paginatePlants(plants, currentPage, perPage) {
  const start = (currentPage - 1) * perPage
  const end = start + perPage
  return plants.slice(start,end)
}