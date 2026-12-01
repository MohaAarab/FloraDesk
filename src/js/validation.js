export function validateName(name) {
  const n = name.trim();
  const regex = /^\p{L}[\p{L} '-]{1,79}$/u;
  return regex.test(n);
}

export function validateQuantity(quantity) {
  const regex = /^(0|[1-9]\d*)$/;
  return regex.test(quantity);
}

export function validatePrice(price) {
  const regex = /^(?:0?\.(?:0[1-9]|[1-9]\d?)|[1-9]\d*(?:\.\d{1,2})?)$/;
  return regex.test(price);
}

export function validateImg(img) {
  const regex = /^(?:https?:\/\/(?:localhost|(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,})(?::\d{1,5})?(?:\/[^\s?#]*)?(?:\?[^\s#]*)?(?:#[^\s]*)?)?$/;
  return regex.test(img.trim());
}

export function validateScientificName(scientificName) {
  const n = scientificName.trim();
  const regex = /^\p{L}+(?:-\p{L}+)*(?: \p{L}+(?:-\p{L}+)*)+$/u;
  return regex.test(n);
}

export function validateCategory(category) {
  const categories = [
    "Aromatique",
    "Plante d'intérieur",
    "Arbre fruitier",
    "Succulente",
    "Plante ornementale"
  ];

  return categories.includes(category);
}

export function validateExposition(exposition) {
  const expositions = [
    "Plein soleil",
    "Mi-ombre",
    "Ombre",
    "Lumière indirecte"
  ];

  return expositions.includes(exposition);
}

export function validateWatering(watering) {
  const options = [
    "Faible",
    "Modéré",
    "Fréquent"
  ];

  return options.includes(watering);
}

export function validateForm(plant) {
  const errors = {};

  if (!validateName(plant.name)) {
    errors.name = "Le nom de la plante est invalide.";
  }

  if (!validateScientificName(plant.scientificName)) {
    errors.scientificName = "Le nom scientifique est invalide.";
  }

  if (!validateCategory(plant.category)) {
    errors.category = "Veuillez sélectionner une catégorie valide.";
  }

  if (!validateExposition(plant.exposition)) {
    errors.exposition = "Veuillez sélectionner une exposition valide.";
  }

  if (!validateWatering(plant.watering)) {
    errors.watering = "Veuillez sélectionner un arrosage valide.";
  }

  if (!validateQuantity(plant.quantity)) {
    errors.quantity = "La quantité doit être un entier positif ou nul.";
  }

  if (!validatePrice(plant.price)) {
    errors.price = "Le prix doit être supérieur à 0 avec deux décimales maximum.";
  }

  if (!validateImg(plant.image)) {
    errors.image = "Veuillez saisir une URL valide.";
  }

  return errors;
}