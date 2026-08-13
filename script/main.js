import { searchRecipes } from "./api.js";
import { displayRecipes, displayFavorites } from "./ui.js";
import { displayShoppingList } from "./shoppingList.js";
import {
    saveSearch,
    displaySearchHistory
} from "./searchHistory.js";

const form = document.querySelector("#searchForm");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const ingredients = document
        .querySelector("#ingredients")
        .value
        .trim();

    if (!ingredients) return;

    const recipes = await searchRecipes(ingredients);
    displayRecipes(recipes);
    saveSearch(ingredients);
    displaySearchHistory();

});

displayFavorites();
displayShoppingList();
displaySearchHistory();