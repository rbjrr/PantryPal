const STORAGE_KEY = "pantryPalFavorites";

export function loadRecipes() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveRecipe(recipe) {

    const recipes = loadRecipes();

    const alreadySaved = recipes.some(item => item.id === recipe.id);

    if (alreadySaved) return;

    recipes.push(recipe);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}