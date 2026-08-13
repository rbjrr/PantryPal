const SHOPPING_LIST_KEY = "pantryPalShoppingList";

export function loadShoppingList() {

    return JSON.parse(
        localStorage.getItem(SHOPPING_LIST_KEY)
    ) || [];

}

export function addToShoppingList(ingredient) {

    const shoppingList = loadShoppingList();

    const alreadyExists = shoppingList.some(
        item => item.name.toLowerCase() === ingredient.name.toLowerCase()
    );

    if (alreadyExists) return;

    shoppingList.push({
        name: ingredient.name,
        checked: false
    });

    localStorage.setItem(
        SHOPPING_LIST_KEY,
        JSON.stringify(shoppingList)
    );

}

export function removeFromShoppingList(ingredientName) {

    const shoppingList = loadShoppingList();

    const updatedList = shoppingList.filter(
        item => item.name.toLowerCase() !== ingredientName.toLowerCase()
    );

    localStorage.setItem(
        SHOPPING_LIST_KEY,
        JSON.stringify(updatedList)
    );

}

export function removeSelectedItems() {

    const shoppingList = loadShoppingList();

    const remainingItems = shoppingList.filter(
        item => !item.checked
    );

    localStorage.setItem(
        SHOPPING_LIST_KEY,
        JSON.stringify(remainingItems)
    );

}

export function displayShoppingList() {

    const container = document.querySelector("#shoppingListContainer");

    const shoppingList = loadShoppingList();

    container.innerHTML = "";

    if (shoppingList.length === 0) {

        container.innerHTML = "<p>Your shopping list is empty.</p>";

        return;
    }

    const listContainer = document.createElement("div");

    listContainer.className = "shopping-items";

    shoppingList.forEach(ingredient => {

        const item = document.createElement("div");

        item.className = "shopping-item";

        item.innerHTML = `
            <label>
                <input 
                    type="checkbox" 
                    class="shopping-checkbox"
                    ${ingredient.checked ? "checked" : ""}
                >

                <span>${ingredient.name}</span>
            </label>

            <button class="remove-shopping-item">
                Remove
            </button>
        `;

        const checkbox = item.querySelector(
            ".shopping-checkbox"
        );

        checkbox.addEventListener("change", () => {

            const updatedList = loadShoppingList();

            const ingredientToUpdate = updatedList.find(
                item =>
                    item.name.toLowerCase() ===
                    ingredient.name.toLowerCase()
            );

            if (ingredientToUpdate) {

                ingredientToUpdate.checked =
                    checkbox.checked;

                localStorage.setItem(
                    SHOPPING_LIST_KEY,
                    JSON.stringify(updatedList)
                );

            }

            displayShoppingList();

        });

        const removeButton = item.querySelector(
            ".remove-shopping-item"
        );

        removeButton.addEventListener("click", () => {

            removeFromShoppingList(
                ingredient.name
            );

            displayShoppingList();

        });

        listContainer.appendChild(item);

    });

    container.appendChild(listContainer);

    const removeSelectedButton =
        document.createElement("button");

    removeSelectedButton.textContent =
        "Remove Selected";

    removeSelectedButton.className =
        "remove-selected-button";

    removeSelectedButton.addEventListener(
        "click",
        () => {

            removeSelectedItems();

            displayShoppingList();

        }
    );

    container.appendChild(removeSelectedButton);

}