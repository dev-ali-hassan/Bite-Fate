# Bite Fate

Bite Fate is an offline recipe suggestion app. Users pick ingredients they already have, then the app ranks recipes by match percentage, shows missing ingredients, opens full cooking steps, saves favorites, and builds a shopping list.

## Screenshots

### Ingredients

![Ingredients screen](git%20pic.png)

### Recipe Finder

![Recipe finder screen](git%20pic%202.png)

### Recipe Cards

![Recipe cards screen](git%20pic%203.png)

### Cooking Steps

![Cooking steps screen](git%20pic%204.png)

## What Is Implemented

- Ingredient picker with categories and custom ingredients
- Visual fruit and vegetable picker beside the add button
- Recipe matching with match percentage and missing items
- Country focus filter with 19 recipe regions, including Pakistan, United States, India, Middle East, Mexico, Italy, Japan, Korea, Thailand, China, Greece, Spain, France, Turkey, Morocco, Brazil, Indonesia, Vietnam, and Global recipes
- Cooking modes: Lazy, Quick, Basic, Cheap, Premium, Professional, Healthy, Student, and Leftover
- Taste preference filters: Spicy, Creamy, Sweet, Crispy, Fresh, Tangy, Savory, and Comfort
- AI recipe generator with Gemini support from selected pantry ingredients
- Recipe detail panel with steps and missing ingredient highlights
- Favorites saved in `localStorage`
- Shopping list saved in `localStorage`
- Manual shopping list items
- Inline cooking timer inside the selected recipe detail
- Responsive desktop, tablet, and mobile layout

## File Structure

```text
Bite Fate/
  index.html
  css/
    styles.css
  js/
    data.js
    app.js
  server.js
  package.json
```

## How To Run

Open `index.html` in a browser. No database, backend, login, or install step is required.

For local Gemini `.env` support, create `.env` from `.env.example`, then run:

```powershell
npm start
```

Open:

```text
http://localhost:4173
```

If `GEMINI_API_KEY` exists in `.env`, the app uses it automatically. On GitHub Pages, visitors can paste their own Gemini API key in the header; it is saved only in their browser.

## GitHub Pages

Suggested live URL after enabling GitHub Pages:

```text
https://alihassan1304.github.io/Bite-Fate/
```

Use GitHub Pages with `main` branch and `/(root)` folder because this project is a static site.

## How To Add More Recipes

Open `js/data.js` and add another object to the `recipes` array:

```js
{
  id: "unique-recipe-id",
  name: "Recipe Name",
  country: "Pakistan",
  ingredients: ["rice", "egg", "tomato", "oil", "salt"],
  time: 20,
  difficulty: "Easy",
  tags: ["cheap", "student"],
  steps: [
    "First step.",
    "Second step."
  ]
}
```

Use ingredient names consistently so matching stays accurate.
