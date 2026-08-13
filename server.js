import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());

const PORT = 3000;

// Permite servir os arquivos do seu projeto
app.use(express.static("."));

app.get("/api/recipes", async (req, res) => {

    const ingredients = req.query.ingredients;
    if (!ingredients) {
        return res.status(400).json({
            error: "Ingredients are required."
        });
    }

    const url =
        `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${encodeURIComponent(ingredients)}&number=12&apiKey=${process.env.SPOONACULAR_API_KEY}`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to load recipes.");
        }

        const recipes = await response.json();

        res.json(recipes);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Unable to load recipes."
        });

    }

});

app.get("/api/recipes/:id", async (req, res) => {

    const recipeId = req.params.id;

    const url =
        `https://api.spoonacular.com/recipes/${recipeId}/information?apiKey=${process.env.SPOONACULAR_API_KEY}`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to load recipe details.");
        }

        const recipe = await response.json();

        res.json(recipe);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Unable to load recipe details."
        });

    }

});

app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});