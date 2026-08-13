import { saveRecipe, loadRecipes } from "./storage.js";
import { addToShoppingList } from "./shoppingList.js";
import { getRecipeDetails } from "./api.js";

export function displayRecipes(recipes) {

    const container = document.querySelector("#recipeContainer");

    container.innerHTML = "";

    if (recipes.length === 0) {

        container.innerHTML = "<p>No recipes found.</p>";
        return;
    }

    recipes.forEach(recipe => {

        const card = document.createElement("article");

        card.className = "recipe-card";

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">

            <div class="recipe-card-content">

                <h3>${recipe.title}</h3>

                <p>Missing ingredients: ${recipe.missedIngredientCount}</p>

                <button class="save-button">Save</button>
                <button class="shopping-button">Add to Shopping List</button>
                <button class="details-button">
                     View Details
        </button>

            </div>
        `;

        const saveButton = card.querySelector(".save-button");
        const shoppingButton = card.querySelector(".shopping-button");
        const detailsButton = card.querySelector(".details-button");

        saveButton.addEventListener("click", () => {

            saveRecipe(recipe);

            displayFavorites();

        });

        shoppingButton.addEventListener("click", () => {

            recipe.missedIngredients.forEach(ingredient => {

                addToShoppingList({
                    name: ingredient.name
                });

            });

            shoppingButton.textContent = "Added!";

        });

        container.appendChild(card);

        detailsButton.addEventListener("click", async () => {

            const recipeDetails = await getRecipeDetails(recipe.id);

            if (!recipeDetails) return;

            const modal = document.querySelector("#recipeModal");
            const body = document.querySelector("#modalBody");

            body.innerHTML = `
        <h2>${recipeDetails.title}</h2>

        <img
            src="${recipeDetails.image}"
            alt="${recipeDetails.title}"
        >

        <p>
            <strong>Ready in:</strong>
            ${recipeDetails.readyInMinutes} minutes
        </p>

        <p>
            <strong>Servings:</strong>
            ${recipeDetails.servings}
        </p>

        <h3>Ingredients</h3>

        <ul>
            ${recipeDetails.extendedIngredients
                    .map(item => `<li>${item.original}</li>`)
                    .join("")}
        </ul>

        <h3>Summary</h3>

        <p>${recipeDetails.summary}</p>
    `;

            modal.classList.remove("hidden");

        });

    });

}

const closeModal = document.querySelector("#closeModal");

closeModal.addEventListener("click", () => {

    const modal = document.querySelector("#recipeModal");

    modal.classList.add("hidden");

});

export function displayFavorites() {

    const container = document.querySelector("#favoritesContainer");

    const favorites = loadRecipes();

    container.innerHTML = "";

    if (favorites.length === 0) {

        container.innerHTML = "<p>No saved recipes yet.</p>";

        return;
    }

    favorites.forEach(recipe => {

        const card = document.createElement("article");

        card.className = "recipe-card";

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">

            <div class="recipe-card-content">

                <h3>${recipe.title}</h3>

            </div>
        `;

        container.appendChild(card);

    });

}