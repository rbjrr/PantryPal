const SEARCH_HISTORY_KEY = "pantryPalSearchHistory";

export function loadSearchHistory() {

    return JSON.parse(
        localStorage.getItem(SEARCH_HISTORY_KEY)
    ) || [];

}

export function saveSearch(ingredients) {

    const history = loadSearchHistory();

    const alreadyExists = history.some(
        item => item.toLowerCase() === ingredients.toLowerCase()
    );

    if (alreadyExists) return;

    history.unshift(ingredients);

    const limitedHistory = history.slice(0, 5);

    localStorage.setItem(
        SEARCH_HISTORY_KEY,
        JSON.stringify(limitedHistory)
    );

}

export function displaySearchHistory() {

    const container = document.querySelector(
        "#searchHistoryContainer"
    );

    const history = loadSearchHistory();

    container.innerHTML = "";

    if (history.length === 0) {

        container.innerHTML = "<p>No recent searches.</p>";

        return;
    }

    history.forEach(search => {

        const item = document.createElement("button");

        item.className = "history-item";

        item.textContent = search;

        item.addEventListener("click", () => {

            const input = document.querySelector("#ingredients");

            input.value = search;

        });

        container.appendChild(item);

    });

}