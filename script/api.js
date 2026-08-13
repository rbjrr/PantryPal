export async function searchRecipes(ingredients) {

    const url = `http://localhost:3000/api/recipes?ingredients=${encodeURIComponent(ingredients)}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to load recipes.");
        }

        const recipes = await response.json();

        return recipes;

    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getRecipeDetails(id) {

    const url = `http://localhost:3000/api/recipes/${id}`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to load recipe details.");
        }

        return await response.json();

    } catch (error) {

        console.error(error);

        return null;

    }

}