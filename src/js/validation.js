export function validateName(name) {
  const regex = /^\p{L}[a-zA-ZÀ-ÿ ]{2,}$/u;
  return regex.test(name.trim());
}

export function validateQuantity(quantity) {
  const regex = /^[0-9]+$/;
  return regex.test(quantity.trim());
}

export function validatePrice(price) {
  const p = price.trim()
  const regex = /^\d+([.,]\d{,2})?$/;
  const test = regex.test(p);
  const n = p.replace(",", ".")
  return test && Number(n) > 0
}

export function validateImg(img) {
  let url = img.trim();
  const regex = /^https?:\/\/\S+$/;

  return url === "" || regex.test(url);
}

export function validateScientificName(scientificName) {
  let n = scientificName.trim();
  const regex = /^[\p{L} -]+$/u;
  return n = "" || regex.test(n);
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