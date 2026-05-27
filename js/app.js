(function () {
  const STORAGE_KEYS = {
    ingredients: "biteFate.selectedIngredients",
    favorites: "biteFate.favoriteIds",
    shopping: "biteFate.shoppingList",
    country: "biteFate.countryFilter",
    taste: "biteFate.tasteFilter",
    geminiKey: "biteFate.geminiApiKey"
  };

  const GEMINI_MODEL = "gemini-2.5-flash";

  const data = window.BITE_FATE_DATA || {};
  const ingredientCatalog = data.ingredientCatalog || {};
  const recipes = data.recipes || [];
  const aliases = data.aliases || {};
  const countries = data.countries || [];
  const modes = data.cookingModes || [];
  const primaryModeIds = ["quick", "basic", "cheap", "professional"];
  const tastePreferences = data.tastePreferences || [];
  const primaryTasteIds = ["all", "spicy", "sweet", "crispy", "comfort"];
  const produceGallery = data.produceGallery || [];
  const savedGeminiKey = localStorage.getItem(STORAGE_KEYS.geminiKey) || "";
  const nutritionLookup = {
    egg: { calories: 72, protein: 6, fat: 5, carbs: 0, sugar: 0 },
    chicken: { calories: 210, protein: 32, fat: 8, carbs: 0, sugar: 0 },
    tuna: { calories: 120, protein: 26, fat: 1, carbs: 0, sugar: 0 },
    beef: { calories: 250, protein: 26, fat: 15, carbs: 0, sugar: 0 },
    "ground beef": { calories: 290, protein: 24, fat: 21, carbs: 0, sugar: 0 },
    mutton: { calories: 280, protein: 25, fat: 20, carbs: 0, sugar: 0 },
    turkey: { calories: 170, protein: 28, fat: 6, carbs: 0, sugar: 0 },
    shrimp: { calories: 100, protein: 20, fat: 1, carbs: 1, sugar: 0 },
    salmon: { calories: 230, protein: 25, fat: 14, carbs: 0, sugar: 0 },
    tofu: { calories: 95, protein: 10, fat: 6, carbs: 2, sugar: 1 },
    lentils: { calories: 180, protein: 12, fat: 1, carbs: 32, sugar: 2 },
    chickpeas: { calories: 210, protein: 11, fat: 4, carbs: 35, sugar: 6 },
    beans: { calories: 190, protein: 12, fat: 1, carbs: 34, sugar: 1 },
    paneer: { calories: 260, protein: 14, fat: 21, carbs: 4, sugar: 2 },
    rice: { calories: 205, protein: 4, fat: 0, carbs: 45, sugar: 0 },
    pasta: { calories: 220, protein: 8, fat: 1, carbs: 43, sugar: 1 },
    bread: { calories: 160, protein: 6, fat: 2, carbs: 28, sugar: 3 },
    noodles: { calories: 210, protein: 7, fat: 2, carbs: 40, sugar: 1 },
    potatoes: { calories: 160, protein: 4, fat: 0, carbs: 37, sugar: 2 },
    tortilla: { calories: 140, protein: 4, fat: 3, carbs: 24, sugar: 1 },
    oats: { calories: 150, protein: 5, fat: 3, carbs: 27, sugar: 1 },
    onion: { calories: 40, protein: 1, fat: 0, carbs: 9, sugar: 4 },
    tomato: { calories: 25, protein: 1, fat: 0, carbs: 5, sugar: 3 },
    spinach: { calories: 20, protein: 2, fat: 0, carbs: 3, sugar: 0 },
    carrot: { calories: 35, protein: 1, fat: 0, carbs: 8, sugar: 4 },
    "bell pepper": { calories: 30, protein: 1, fat: 0, carbs: 7, sugar: 4 },
    cucumber: { calories: 16, protein: 1, fat: 0, carbs: 4, sugar: 2 },
    cabbage: { calories: 25, protein: 1, fat: 0, carbs: 6, sugar: 3 },
    peas: { calories: 65, protein: 4, fat: 0, carbs: 11, sugar: 4 },
    corn: { calories: 90, protein: 3, fat: 1, carbs: 19, sugar: 6 },
    mushrooms: { calories: 20, protein: 3, fat: 0, carbs: 3, sugar: 1 },
    lettuce: { calories: 10, protein: 1, fat: 0, carbs: 2, sugar: 1 },
    broccoli: { calories: 45, protein: 4, fat: 0, carbs: 9, sugar: 2 },
    cauliflower: { calories: 30, protein: 2, fat: 0, carbs: 5, sugar: 2 },
    zucchini: { calories: 25, protein: 2, fat: 0, carbs: 4, sugar: 2 },
    pumpkin: { calories: 50, protein: 2, fat: 0, carbs: 12, sugar: 5 },
    "sweet potato": { calories: 115, protein: 2, fat: 0, carbs: 27, sugar: 6 },
    beetroot: { calories: 45, protein: 2, fat: 0, carbs: 10, sugar: 7 },
    radish: { calories: 15, protein: 1, fat: 0, carbs: 3, sugar: 2 },
    celery: { calories: 15, protein: 1, fat: 0, carbs: 3, sugar: 1 },
    kale: { calories: 35, protein: 3, fat: 1, carbs: 7, sugar: 1 },
    okra: { calories: 35, protein: 2, fat: 0, carbs: 7, sugar: 1 },
    "green beans": { calories: 35, protein: 2, fat: 0, carbs: 8, sugar: 3 },
    asparagus: { calories: 25, protein: 3, fat: 0, carbs: 5, sugar: 2 },
    squash: { calories: 40, protein: 1, fat: 0, carbs: 10, sugar: 4 },
    eggplant: { calories: 35, protein: 1, fat: 0, carbs: 8, sugar: 3 },
    banana: { calories: 105, protein: 1, fat: 0, carbs: 27, sugar: 14 },
    apple: { calories: 95, protein: 0, fat: 0, carbs: 25, sugar: 19 },
    mango: { calories: 100, protein: 1, fat: 1, carbs: 25, sugar: 23 },
    orange: { calories: 62, protein: 1, fat: 0, carbs: 15, sugar: 12 },
    strawberry: { calories: 50, protein: 1, fat: 0, carbs: 12, sugar: 7 },
    grapes: { calories: 70, protein: 1, fat: 0, carbs: 18, sugar: 16 },
    avocado: { calories: 160, protein: 2, fat: 15, carbs: 9, sugar: 1 },
    pineapple: { calories: 80, protein: 1, fat: 0, carbs: 21, sugar: 16 },
    watermelon: { calories: 45, protein: 1, fat: 0, carbs: 11, sugar: 9 },
    pear: { calories: 100, protein: 1, fat: 0, carbs: 27, sugar: 17 },
    peach: { calories: 60, protein: 1, fat: 0, carbs: 15, sugar: 13 },
    blueberries: { calories: 85, protein: 1, fat: 0, carbs: 21, sugar: 15 },
    kiwi: { calories: 45, protein: 1, fat: 0, carbs: 11, sugar: 7 },
    papaya: { calories: 60, protein: 1, fat: 0, carbs: 15, sugar: 9 },
    pomegranate: { calories: 120, protein: 2, fat: 2, carbs: 26, sugar: 18 },
    dates: { calories: 130, protein: 1, fat: 0, carbs: 36, sugar: 32 },
    coconut: { calories: 160, protein: 2, fat: 15, carbs: 7, sugar: 3 },
    cheese: { calories: 115, protein: 7, fat: 9, carbs: 1, sugar: 0 },
    milk: { calories: 120, protein: 8, fat: 5, carbs: 12, sugar: 12 },
    yogurt: { calories: 100, protein: 9, fat: 3, carbs: 9, sugar: 7 },
    cream: { calories: 200, protein: 2, fat: 20, carbs: 4, sugar: 3 },
    butter: { calories: 100, protein: 0, fat: 11, carbs: 0, sugar: 0 },
    oil: { calories: 120, protein: 0, fat: 14, carbs: 0, sugar: 0 },
    salt: { calories: 0, protein: 0, fat: 0, carbs: 0, sugar: 0 },
    pepper: { calories: 5, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    garlic: { calories: 10, protein: 0, fat: 0, carbs: 2, sugar: 0 },
    ginger: { calories: 5, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    lemon: { calories: 10, protein: 0, fat: 0, carbs: 3, sugar: 1 },
    "green chili": { calories: 5, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    cumin: { calories: 8, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    turmeric: { calories: 8, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    "garam masala": { calories: 8, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    "coriander powder": { calories: 6, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    "red chili powder": { calories: 6, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    paprika: { calories: 6, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    "chili flakes": { calories: 6, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    cinnamon: { calories: 6, protein: 0, fat: 0, carbs: 2, sugar: 0 },
    cardamom: { calories: 4, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    cloves: { calories: 6, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    "bay leaf": { calories: 2, protein: 0, fat: 0, carbs: 0, sugar: 0 },
    "mustard seeds": { calories: 10, protein: 1, fat: 1, carbs: 1, sugar: 0 },
    "fennel seeds": { calories: 7, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    fenugreek: { calories: 7, protein: 1, fat: 0, carbs: 1, sugar: 0 },
    "black cumin": { calories: 7, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    ajwain: { calories: 7, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    asafoetida: { calories: 2, protein: 0, fat: 0, carbs: 0, sugar: 0 },
    amchur: { calories: 5, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    "black salt": { calories: 0, protein: 0, fat: 0, carbs: 0, sugar: 0 },
    "kashmiri chili": { calories: 6, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    "kasuri methi": { calories: 4, protein: 0, fat: 0, carbs: 1, sugar: 0 },
    "mustard oil": { calories: 120, protein: 0, fat: 14, carbs: 0, sugar: 0 },
    tamarind: { calories: 20, protein: 0, fat: 0, carbs: 5, sugar: 4 },
    "soy sauce": { calories: 10, protein: 1, fat: 0, carbs: 1, sugar: 0 },
    vinegar: { calories: 3, protein: 0, fat: 0, carbs: 0, sugar: 0 },
    "peanut butter": { calories: 190, protein: 7, fat: 16, carbs: 7, sugar: 3 },
    honey: { calories: 65, protein: 0, fat: 0, carbs: 17, sugar: 17 },
    sugar: { calories: 45, protein: 0, fat: 0, carbs: 12, sugar: 12 },
    semolina: { calories: 180, protein: 6, fat: 1, carbs: 37, sugar: 1 },
    vermicelli: { calories: 180, protein: 6, fat: 1, carbs: 38, sugar: 1 },
    "gram flour": { calories: 180, protein: 10, fat: 3, carbs: 30, sugar: 5 },
    "wheat flour": { calories: 180, protein: 6, fat: 1, carbs: 38, sugar: 1 },
    "rice flakes": { calories: 160, protein: 3, fat: 1, carbs: 35, sugar: 0 },
    peanuts: { calories: 170, protein: 7, fat: 14, carbs: 5, sugar: 1 },
    khoya: { calories: 160, protein: 6, fat: 10, carbs: 12, sugar: 11 },
    "condensed milk": { calories: 130, protein: 3, fat: 3, carbs: 22, sugar: 22 },
    "milk powder": { calories: 120, protein: 6, fat: 6, carbs: 10, sugar: 10 },
    coriander: { calories: 2, protein: 0, fat: 0, carbs: 0, sugar: 0 },
    mint: { calories: 2, protein: 0, fat: 0, carbs: 0, sugar: 0 },
    broth: { calories: 20, protein: 2, fat: 1, carbs: 1, sugar: 0 }
  };
  const ingredientAmountGuide = {
    egg: { qty: 1, unit: "egg" },
    chicken: { qty: 150, unit: "g" },
    tuna: { qty: 90, unit: "g" },
    beef: { qty: 150, unit: "g" },
    "ground beef": { qty: 140, unit: "g" },
    mutton: { qty: 160, unit: "g" },
    turkey: { qty: 140, unit: "g" },
    shrimp: { qty: 120, unit: "g" },
    salmon: { qty: 150, unit: "g" },
    tofu: { qty: 120, unit: "g" },
    lentils: { qty: 0.35, unit: "cup" },
    chickpeas: { qty: 0.5, unit: "cup" },
    beans: { qty: 0.5, unit: "cup" },
    paneer: { qty: 100, unit: "g" },
    rice: { qty: 0.5, unit: "cup" },
    pasta: { qty: 90, unit: "g" },
    bread: { qty: 1, unit: "slice" },
    noodles: { qty: 90, unit: "g" },
    potatoes: { qty: 1, unit: "medium" },
    tortilla: { qty: 1, unit: "piece" },
    oats: { qty: 0.5, unit: "cup" },
    onion: { qty: 0.5, unit: "medium" },
    tomato: { qty: 1, unit: "medium" },
    spinach: { qty: 1, unit: "cup" },
    carrot: { qty: 0.5, unit: "medium" },
    "bell pepper": { qty: 0.5, unit: "medium" },
    cucumber: { qty: 0.5, unit: "medium" },
    cabbage: { qty: 1, unit: "cup" },
    peas: { qty: 0.35, unit: "cup" },
    corn: { qty: 0.35, unit: "cup" },
    mushrooms: { qty: 0.75, unit: "cup" },
    lettuce: { qty: 1, unit: "cup" },
    broccoli: { qty: 1, unit: "cup" },
    cauliflower: { qty: 1, unit: "cup" },
    zucchini: { qty: 0.5, unit: "medium" },
    pumpkin: { qty: 1, unit: "cup" },
    "sweet potato": { qty: 0.75, unit: "cup" },
    beetroot: { qty: 0.5, unit: "medium" },
    radish: { qty: 2, unit: "piece" },
    celery: { qty: 1, unit: "stalk" },
    kale: { qty: 1, unit: "cup" },
    okra: { qty: 0.75, unit: "cup" },
    "green beans": { qty: 0.75, unit: "cup" },
    asparagus: { qty: 5, unit: "piece" },
    squash: { qty: 0.75, unit: "cup" },
    eggplant: { qty: 0.5, unit: "medium" },
    turnip: { qty: 0.5, unit: "medium" },
    "bottle gourd": { qty: 1, unit: "cup" },
    "bitter gourd": { qty: 1, unit: "cup" },
    "curry leaves": { qty: 6, unit: "leaf" },
    "fenugreek leaves": { qty: 1, unit: "cup" },
    banana: { qty: 0.5, unit: "piece" },
    apple: { qty: 0.5, unit: "piece" },
    mango: { qty: 0.5, unit: "cup" },
    orange: { qty: 0.5, unit: "piece" },
    strawberry: { qty: 0.5, unit: "cup" },
    grapes: { qty: 0.5, unit: "cup" },
    avocado: { qty: 0.5, unit: "piece" },
    pineapple: { qty: 0.5, unit: "cup" },
    watermelon: { qty: 0.75, unit: "cup" },
    pear: { qty: 0.5, unit: "piece" },
    peach: { qty: 0.5, unit: "piece" },
    blueberries: { qty: 0.5, unit: "cup" },
    kiwi: { qty: 0.5, unit: "piece" },
    papaya: { qty: 0.5, unit: "cup" },
    pomegranate: { qty: 0.35, unit: "cup" },
    tamarind: { qty: 1, unit: "tbsp" },
    "raw mango": { qty: 0.5, unit: "piece" },
    dates: { qty: 2, unit: "piece" },
    coconut: { qty: 0.25, unit: "cup" },
    cheese: { qty: 40, unit: "g" },
    milk: { qty: 0.5, unit: "cup" },
    yogurt: { qty: 0.35, unit: "cup" },
    cream: { qty: 0.25, unit: "cup" },
    butter: { qty: 1, unit: "tbsp" },
    khoya: { qty: 45, unit: "g" },
    "condensed milk": { qty: 2, unit: "tbsp" },
    "milk powder": { qty: 2, unit: "tbsp" },
    oil: { qty: 1, unit: "tbsp" },
    "mustard oil": { qty: 1, unit: "tbsp" },
    salt: { qty: 0.25, unit: "tsp" },
    pepper: { qty: 0.125, unit: "tsp" },
    garlic: { qty: 1, unit: "clove" },
    ginger: { qty: 0.5, unit: "tsp" },
    lemon: { qty: 0.5, unit: "piece" },
    "green chili": { qty: 0.5, unit: "piece" },
    cumin: { qty: 0.25, unit: "tsp" },
    turmeric: { qty: 0.25, unit: "tsp" },
    "garam masala": { qty: 0.25, unit: "tsp" },
    "coriander powder": { qty: 0.25, unit: "tsp" },
    "red chili powder": { qty: 0.25, unit: "tsp" },
    paprika: { qty: 0.25, unit: "tsp" },
    "chili flakes": { qty: 0.25, unit: "tsp" },
    cinnamon: { qty: 0.125, unit: "tsp" },
    cardamom: { qty: 1, unit: "pod" },
    cloves: { qty: 1, unit: "piece" },
    "bay leaf": { qty: 1, unit: "leaf" },
    "mustard seeds": { qty: 0.25, unit: "tsp" },
    "fennel seeds": { qty: 0.25, unit: "tsp" },
    fenugreek: { qty: 0.125, unit: "tsp" },
    "black cumin": { qty: 0.25, unit: "tsp" },
    ajwain: { qty: 0.25, unit: "tsp" },
    asafoetida: { qty: 0.125, unit: "tsp" },
    amchur: { qty: 0.25, unit: "tsp" },
    "black salt": { qty: 0.25, unit: "tsp" },
    "kashmiri chili": { qty: 0.25, unit: "tsp" },
    "kasuri methi": { qty: 0.5, unit: "tsp" },
    "soy sauce": { qty: 1, unit: "tbsp" },
    vinegar: { qty: 0.5, unit: "tbsp" },
    "peanut butter": { qty: 1, unit: "tbsp" },
    honey: { qty: 1, unit: "tsp" },
    sugar: { qty: 1, unit: "tbsp" },
    "brown sugar": { qty: 1, unit: "tbsp" },
    jaggery: { qty: 1, unit: "tbsp" },
    semolina: { qty: 0.35, unit: "cup" },
    vermicelli: { qty: 0.35, unit: "cup" },
    "gram flour": { qty: 0.35, unit: "cup" },
    "wheat flour": { qty: 0.5, unit: "cup" },
    "rice flakes": { qty: 0.75, unit: "cup" },
    peanuts: { qty: 2, unit: "tbsp" },
    "rose water": { qty: 0.5, unit: "tsp" },
    "kewra water": { qty: 0.25, unit: "tsp" },
    coriander: { qty: 1, unit: "tbsp" },
    mint: { qty: 1, unit: "tbsp" },
    broth: { qty: 0.75, unit: "cup" }
  };
  const spiceIngredients = new Set([
    "pepper",
    "cumin",
    "turmeric",
    "garam masala",
    "coriander powder",
    "red chili powder",
    "paprika",
    "chili flakes",
    "cinnamon",
    "cardamom",
    "cloves",
    "bay leaf",
    "mustard seeds",
    "fennel seeds",
    "fenugreek",
    "black cumin",
    "ajwain",
    "asafoetida",
    "amchur",
    "black salt",
    "kashmiri chili",
    "kasuri methi",
    "mustard oil",
    "curry leaves",
    "salt",
    "green chili"
  ]);

  const elements = {
    appLayout: document.getElementById("appLayout"),
    flowProgress: document.getElementById("flowProgress"),
    optionIngredientSummary: document.getElementById("optionIngredientSummary"),
    goOptionsButton: document.getElementById("goOptionsButton"),
    cookRecipeButton: document.getElementById("cookRecipeButton"),
    cookingPanel: document.getElementById("cookingPanel"),
    resultToolbar: document.getElementById("resultToolbar"),
    ingredientGroups: document.getElementById("ingredientGroups"),
    selectedIngredientsList: document.getElementById("selectedIngredientsList"),
    selectedCount: document.getElementById("selectedCount"),
    ingredientSearch: document.getElementById("ingredientSearch"),
    customIngredientForm: document.getElementById("customIngredientForm"),
    customIngredientInput: document.getElementById("customIngredientInput"),
    customIngredientButton: document.getElementById("customIngredientButton"),
    producePickerButton: document.getElementById("producePickerButton"),
    producePickerPanel: document.getElementById("producePickerPanel"),
    removeCustomButton: document.getElementById("removeCustomButton"),
    clearIngredientsButton: document.getElementById("clearIngredientsButton"),
    modeFilters: document.getElementById("modeFilters"),
    tasteFilters: document.getElementById("tasteFilters"),
    countryFilter: document.getElementById("countryFilter"),
    difficultyFilter: document.getElementById("difficultyFilter"),
    timeFilter: document.getElementById("timeFilter"),
    ovenFilter: document.getElementById("ovenFilter"),
    recipeSearch: document.getElementById("recipeSearch"),
    recipeResults: document.getElementById("recipeResults"),
    recipeCount: document.getElementById("recipeCount"),
    recipeDetailPanel: document.getElementById("recipeDetailPanel"),
    shoppingList: document.getElementById("shoppingList"),
    manualShoppingForm: document.getElementById("manualShoppingForm"),
    manualShoppingInput: document.getElementById("manualShoppingInput"),
    manualShoppingButton: document.getElementById("manualShoppingButton"),
    clearShoppingButton: document.getElementById("clearShoppingButton"),
    favoritesList: document.getElementById("favoritesList"),
    favoriteCount: document.getElementById("favoriteCount"),
    allRecipesButton: document.getElementById("allRecipesButton"),
    savedRecipesButton: document.getElementById("savedRecipesButton"),
    aiKeyPanel: document.getElementById("aiKeyPanel"),
    aiKeyStatus: document.getElementById("aiKeyStatus"),
    geminiKeyInput: document.getElementById("geminiKeyInput"),
    saveGeminiKeyButton: document.getElementById("saveGeminiKeyButton"),
    clearGeminiKeyButton: document.getElementById("clearGeminiKeyButton"),
    aiReadyBadge: document.getElementById("aiReadyBadge"),
    aiHelperText: document.getElementById("aiHelperText"),
    aiRecipeOutput: document.getElementById("aiRecipeOutput")
  };

  const allKnownIngredients = new Set(
    Object.values(ingredientCatalog)
      .flat()
      .concat(recipes.flatMap((recipe) => recipe.ingredients))
      .map(normalizeIngredient)
  );

  const state = {
    selectedIngredients: new Set(),
    favoriteIds: new Set(loadArray(STORAGE_KEYS.favorites)),
    shoppingList: loadArray(STORAGE_KEYS.shopping),
    activeModes: new Set(),
    activeRecipeId: null,
    producePickerOpen: false,
    ingredientQuery: "",
    recipeQuery: "",
    recipeRequest: "",
    countryFilter: localStorage.getItem(STORAGE_KEYS.country) || "all",
    activeTaste: getSavedTastePreference(),
    showMoreModes: false,
    showMoreTastes: false,
    currentView: "finder",
    flowStep: "ingredients",
    servings: 2,
    difficultyFilter: "all",
    timeFilter: "all",
    ovenFilter: "all",
    aiKey: savedGeminiKey,
    aiSource: savedGeminiKey ? "browser" : "none",
    aiBackendReady: false,
    aiBusy: false,
    aiRecipe: null,
    aiMessage: "",
    timer: {
      totalSeconds: 0,
      remainingSeconds: 0,
      recipeId: null,
      recipeName: "",
      intervalId: null,
      isPaused: false
    }
  };

  function init() {
    cleanStaleFormUrl();
    renderCountryOptions();
    renderModeFilters();
    renderTasteFilters();
    renderProducePicker();
    renderIngredientGroups();
    renderAiAccess();
    renderAiPanel();
    renderAll();
    bindEvents();
    detectAiBackend();
  }

  function cleanStaleFormUrl() {
    if (!window.history || (!window.location.search && !window.location.hash)) {
      return;
    }

    window.history.replaceState(null, "", window.location.pathname);
  }

  function bindEvents() {
    elements.ingredientGroups.addEventListener("click", handleIngredientClick);
    elements.selectedIngredientsList.addEventListener("click", handleSelectedIngredientClick);
    elements.modeFilters.addEventListener("click", handleModeClick);
    elements.tasteFilters.addEventListener("click", handleTasteClick);
    elements.producePickerPanel.addEventListener("click", handleProducePickerClick);
    elements.recipeResults.addEventListener("click", handleRecipeResultClick);
    elements.recipeResults.addEventListener("input", handleRecipeResultsInput);
    elements.recipeDetailPanel.addEventListener("click", handleRecipeDetailClick);
    elements.shoppingList.addEventListener("click", handleShoppingClick);
    elements.favoritesList.addEventListener("click", handleFavoriteClick);

    elements.customIngredientButton.addEventListener("click", addCustomIngredient);
    elements.manualShoppingButton.addEventListener("click", addManualShoppingItem);
    elements.producePickerButton.addEventListener("click", toggleProducePicker);

    elements.customIngredientInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        addCustomIngredient();
      }
    });

    elements.manualShoppingInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        addManualShoppingItem();
      }
    });

    elements.ingredientSearch.addEventListener("input", (event) => {
      state.ingredientQuery = event.target.value.trim().toLowerCase();
      renderIngredientGroups();
    });

    elements.countryFilter.addEventListener("change", (event) => {
      state.countryFilter = event.target.value;
      localStorage.setItem(STORAGE_KEYS.country, state.countryFilter);
      renderResultsAndDetail();
    });

    elements.difficultyFilter.addEventListener("change", (event) => {
      state.difficultyFilter = event.target.value;
      renderResultsAndDetail();
    });

    elements.timeFilter.addEventListener("change", (event) => {
      state.timeFilter = event.target.value;
      renderResultsAndDetail();
    });

    elements.ovenFilter.addEventListener("change", (event) => {
      state.ovenFilter = event.target.value;
      renderResultsAndDetail();
    });

    elements.recipeSearch.addEventListener("input", (event) => {
      updateRecipeSearch(event.target.value, { clearAiRecipe: true });
      renderResultsAndDetail();
      renderAiPanel();
    });

    elements.recipeSearch.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && state.selectedIngredients.size) {
        event.preventDefault();
        startCookingFlow();
      }
    });

    elements.recipeSearch.addEventListener("search", (event) => {
      updateRecipeSearch(event.target.value, { clearAiRecipe: true });
      renderResultsAndDetail();
      renderAiPanel();
    });

    elements.removeCustomButton.addEventListener("click", removeCustomIngredients);
    elements.clearIngredientsButton.addEventListener("click", clearSelectedIngredients);
    elements.clearShoppingButton.addEventListener("click", clearShoppingList);
    elements.allRecipesButton.addEventListener("click", showAllRecipesScreen);
    elements.savedRecipesButton.addEventListener("click", showSavedRecipesScreen);
    elements.saveGeminiKeyButton.addEventListener("click", saveGeminiKey);
    elements.clearGeminiKeyButton.addEventListener("click", clearGeminiKey);
    elements.aiRecipeOutput.addEventListener("click", handleAiRecipeClick);
    document.addEventListener("click", handleFlowClick);

    elements.geminiKeyInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        saveGeminiKey();
      }
    });
  }

  function renderAll() {
    renderSelectedIngredients();
    renderResultsAndDetail();
    renderShoppingList();
    renderFavorites();
    renderAiAccess();
    renderAiPanel();
    syncModeButtons();
    syncTasteButtons();
    renderFlow();
  }

  function renderResultsAndDetail() {
    const recipesWithMatches = getRecipesForCurrentView();
    renderResults(recipesWithMatches);
    renderRecipeDetail();
    syncViewButtons();
  }

  function updateRecipeSearch(value, options = {}) {
    const rawValue = String(value || "");
    const request = rawValue.trim();
    const isDesiredSearch = options.desired !== false;
    const previousRequest = state.recipeRequest;

    state.recipeQuery = request.toLowerCase();

    if (isDesiredSearch) {
      state.recipeRequest = request;

      if (options.clearAiRecipe && previousRequest !== request) {
        state.aiRecipe = null;
        state.aiMessage = "";
      }
    }

    if (options.syncInput !== false) {
      elements.recipeSearch.value = rawValue;
    }
  }

  function renderFlow() {
    const selected = Array.from(state.selectedIngredients).sort();
    const selectedCount = selected.length;
    const steps = ["ingredients", "options", "cooking", "results"];
    const currentStepIndex = Math.max(0, steps.indexOf(state.flowStep));

    elements.appLayout.dataset.flowStep = state.flowStep;
    document.body.dataset.flowStep = state.flowStep;
    elements.goOptionsButton.disabled = selectedCount === 0;
    elements.cookRecipeButton.disabled = selectedCount === 0 || state.aiBusy;

    if (selectedCount) {
      const preview = selected.slice(0, 8).map(formatIngredient).join(", ");
      const extra = selectedCount > 8 ? `, +${selectedCount - 8} more` : "";
      elements.optionIngredientSummary.textContent = `${selectedCount} ingredient${selectedCount === 1 ? "" : "s"} selected: ${preview}${extra}.`;
    } else {
      elements.optionIngredientSummary.textContent = "No ingredients selected yet. Go back and choose at least one item.";
    }

    elements.flowProgress.querySelectorAll("[data-flow-step-indicator]").forEach((step) => {
      const stepName = step.dataset.flowStepIndicator;
      const stepIndex = steps.indexOf(stepName);
      step.classList.toggle("active", stepName === state.flowStep);
      step.classList.toggle("complete", stepIndex > -1 && stepIndex < currentStepIndex);
    });
  }

  function renderCountryOptions() {
    elements.countryFilter.innerHTML = countries
      .map((country) => {
        const selected = country.value === state.countryFilter ? "selected" : "";
        return `<option value="${escapeHtml(country.value)}" ${selected}>${escapeHtml(country.label)}</option>`;
      })
      .join("");
  }

  function renderModeFilters() {
    const primaryModes = primaryModeIds
      .map((modeId) => modes.find((mode) => mode.id === modeId))
      .filter(Boolean);
    const extraModes = modes.filter((mode) => !primaryModeIds.includes(mode.id));
    const hasActiveExtraMode = extraModes.some((mode) => state.activeModes.has(mode.id));

    elements.modeFilters.innerHTML = `
      ${primaryModes.map(renderModeButton).join("")}
      <button class="mode-button more-filter-button mode-more-button ${state.showMoreModes || hasActiveExtraMode ? "active" : ""}" type="button" data-mode-action="more" aria-expanded="${state.showMoreModes}">
        <span>${state.showMoreModes ? "Hide" : "More"}</span>
        <small>Filters</small>
      </button>
      ${state.showMoreModes ? extraModes.map(renderModeButton).join("") : ""}
    `;
  }

  function renderModeButton(mode) {
    return `
      <button class="mode-button ${state.activeModes.has(mode.id) ? "active" : ""}" type="button" data-mode="${escapeHtml(mode.id)}" aria-pressed="${state.activeModes.has(mode.id)}">
        <span>${escapeHtml(mode.label)}</span>
        <small>${escapeHtml(mode.description)}</small>
      </button>
    `;
  }

  function renderTasteFilters() {
    const primaryTastes = primaryTasteIds
      .map((tasteId) => getTastePreference(tasteId))
      .filter(Boolean);
    const extraTastes = tastePreferences.filter((preference) => !primaryTasteIds.includes(preference.id));

    elements.tasteFilters.innerHTML = `
      ${primaryTastes.map(renderTasteButton).join("")}
      <button class="taste-button more-filter-button ${state.showMoreTastes ? "active" : ""}" type="button" data-taste-action="more" aria-expanded="${state.showMoreTastes}">
        <span>${state.showMoreTastes ? "Hide" : "More"}</span>
        <small>Filters</small>
      </button>
      ${state.showMoreTastes ? extraTastes.map(renderTasteButton).join("") : ""}
    `;
  }

  function renderTasteButton(preference) {
    return `
      <button class="taste-button ${state.activeTaste === preference.id ? "active" : ""}" type="button" data-taste="${escapeHtml(preference.id)}" aria-pressed="${state.activeTaste === preference.id}">
        <span>${escapeHtml(preference.label)}</span>
        <small>${escapeHtml(preference.description)}</small>
      </button>
    `;
  }

  function renderAiAccess() {
    const hasBrowserKey = Boolean(state.aiKey);
    const usingServerKey = state.aiSource === "server" && state.aiBackendReady;
    const keyLocked = hasBrowserKey || usingServerKey;

    elements.aiKeyPanel.classList.toggle("using-env", usingServerKey);
    elements.aiKeyPanel.classList.toggle("key-locked", keyLocked);
    elements.geminiKeyInput.hidden = keyLocked;
    elements.saveGeminiKeyButton.hidden = keyLocked;
    elements.clearGeminiKeyButton.hidden = keyLocked;

    if (usingServerKey) {
      elements.aiKeyStatus.textContent = "Key locked!";
      elements.geminiKeyInput.value = "";
      return;
    }

    if (hasBrowserKey) {
      elements.aiKeyStatus.textContent = "Key locked!";
      elements.geminiKeyInput.value = "";
      return;
    }

    elements.aiKeyStatus.textContent = "AI key needed";
    elements.geminiKeyInput.placeholder = "Gemini API key";
  }

  function renderAiPanel() {
    const hasAccess = hasAiAccess();
    const selectedCount = state.selectedIngredients.size;
    const accessText = state.aiSource === "server" ? "Using local .env" : state.aiKey ? "Using browser key" : "Offline";

    elements.aiReadyBadge.textContent = accessText;

    if (!hasAccess) {
      elements.aiHelperText.textContent = "Add your Gemini key in the header to create fresh recipes from your pantry.";
    } else if (selectedCount && state.recipeRequest) {
      elements.aiHelperText.textContent = `AI Chef will create ${state.recipeRequest} with your selected pantry ingredients and style choices.`;
    } else if (selectedCount) {
      elements.aiHelperText.textContent = "AI Chef will use your selected pantry ingredients, country focus, taste preference, and cooking modes.";
    } else {
      elements.aiHelperText.textContent = "Select ingredients, choose your style, then cook your recipe.";
    }

    if (state.aiBusy) {
      elements.aiRecipeOutput.innerHTML = `
        <div class="ai-empty">
          <strong>Cooking up a fresh idea...</strong>
          <span>Your pantry and preferences are being turned into a fresh recipe.</span>
        </div>
      `;
      return;
    }

    if (state.aiMessage && !state.aiRecipe) {
      elements.aiRecipeOutput.innerHTML = `
        <div class="ai-empty warning">
          <strong>${escapeHtml(state.aiMessage)}</strong>
          <span>Check the key, quota, or connection, then try again.</span>
        </div>
      `;
      return;
    }

    if (!hasAccess && !state.aiRecipe) {
      elements.aiRecipeOutput.innerHTML = "";
      return;
    }

    if (!state.aiRecipe) {
      elements.aiRecipeOutput.innerHTML = `
        <div class="ai-empty">
          <strong>No AI recipe yet.</strong>
          <span>Generate one when you want something outside the saved recipe list.</span>
        </div>
      `;
      return;
    }

    elements.aiRecipeOutput.innerHTML = renderAiRecipe(state.aiRecipe);
  }

  function renderAiRecipe(recipe) {
    const nutrition = recipe.nutrition || estimateNutrition(recipe);
    const ingredients = recipe.ingredients.map((ingredient) => `<li>${escapeHtml(formatIngredient(ingredient))}</li>`).join("");
    const missing = recipe.missingIngredients.length
      ? recipe.missingIngredients.map((ingredient) => `<li>${escapeHtml(formatIngredient(ingredient))}</li>`).join("")
      : `<li>Nothing extra needed.</li>`;
    const steps = recipe.steps.map((step) => `<li>${escapeHtml(formatInstruction(step))}</li>`).join("");
    const tips = recipe.tips.map((tip) => `<li>${escapeHtml(formatInstruction(tip))}</li>`).join("");

    return `
      <article class="ai-recipe-card">
        <div class="detail-header">
          <div>
            <p class="eyebrow">${escapeHtml(recipe.country || "AI Recipe")}</p>
            <h2>${escapeHtml(recipe.name)}</h2>
          </div>
          <span class="count-pill">${escapeHtml(recipe.taste || "Fresh")}</span>
        </div>
        <p class="ai-summary">${escapeHtml(recipe.shortIntro)}</p>
        <div class="detail-meta">
          <span>${recipe.time} min</span>
          <span>${escapeHtml(recipe.difficulty)}</span>
          <span>Generated</span>
        </div>
        <section class="detail-section nutrition-section">
          <h3>Nutrition estimate</h3>
          ${renderNutritionGrid(nutrition)}
          <p class="nutrition-note">Approximate per serving, based on common ingredient portions.</p>
        </section>
        <div class="detail-actions">
          <button class="btn secondary" type="button" data-ai-action="shop" ${recipe.missingIngredients.length ? "" : "disabled"}>Add Missing Items</button>
          <button class="btn ghost" type="button" data-ai-action="copy">Copy Recipe</button>
        </div>
        <div class="ai-recipe-grid">
          <section>
            <h3>Ingredients</h3>
            <ul>${ingredients}</ul>
          </section>
          <section>
            <h3>Missing</h3>
            <ul>${missing}</ul>
          </section>
        </div>
        <section class="detail-section">
          <h3>Easy Cooking Steps</h3>
          <ol>${steps}</ol>
        </section>
        <section class="detail-section">
          <h3>Helpful Tips</h3>
          <ul>${tips}</ul>
        </section>
      </article>
    `;
  }

  function renderProducePicker() {
    elements.producePickerPanel.hidden = !state.producePickerOpen;
    elements.producePickerButton.setAttribute("aria-expanded", String(state.producePickerOpen));

    if (!state.producePickerOpen) {
      elements.producePickerPanel.innerHTML = "";
      return;
    }

    elements.producePickerPanel.innerHTML = `
      <div class="produce-header">
        <strong>Fruits & vegetables</strong>
        <span>${produceGallery.length} options</span>
      </div>
      <div class="produce-grid">
        ${produceGallery.map(renderProduceCard).join("")}
      </div>
    `;
  }

  function renderProduceCard(item) {
    const ingredient = normalizeIngredient(item.name);
    const active = state.selectedIngredients.has(ingredient);

    return `
      <button class="produce-card ${active ? "active" : ""}" type="button" data-produce="${escapeHtml(ingredient)}" aria-pressed="${active}">
        <span class="produce-picture" aria-hidden="true">${escapeHtml(item.emoji)}</span>
        <span class="produce-name">${escapeHtml(formatIngredient(ingredient))}</span>
        <small>${escapeHtml(item.type)}</small>
      </button>
    `;
  }

  function renderIngredientGroups() {
    const query = state.ingredientQuery;
    const visibleGroups = Object.entries(ingredientCatalog)
      .map(([category, ingredients]) => [category, ingredients.filter((ingredient) => ingredient.includes(query))])
      .filter(([, ingredients]) => ingredients.length);
    const usedCategories = new Set();
    const groups = visibleGroups
      .map(([category, ingredients]) => {
        if (usedCategories.has(category)) {
          return "";
        }

        if (category === "Dairy" || category === "Sweet") {
          const stackedCategories = ["Dairy", "Sweet"]
            .map((stackCategory) => visibleGroups.find(([visibleCategory]) => visibleCategory === stackCategory))
            .filter(Boolean);

          stackedCategories.forEach(([stackCategory]) => usedCategories.add(stackCategory));

          return `
            <div class="ingredient-category-stack">
              ${stackedCategories.map(([stackCategory, stackIngredients]) => renderIngredientCategory(stackCategory, stackIngredients)).join("")}
            </div>
          `;
        }

        usedCategories.add(category);
        return renderIngredientCategory(category, ingredients);
      })
      .join("");

    elements.ingredientGroups.innerHTML = groups || `
      <div class="empty-card small">
        <h2>No ingredient found</h2>
        <p>Add it as a custom ingredient above.</p>
      </div>
    `;
  }

  function renderIngredientCategory(category, ingredients) {
    return `
      <section class="ingredient-category ingredient-category-${escapeHtml(category.toLowerCase())}">
        <h2>${escapeHtml(category)}</h2>
        <div class="chip-grid">
          ${ingredients
            .map((ingredient) => {
              const normalized = normalizeIngredient(ingredient);
              const active = state.selectedIngredients.has(normalized);

              return `
                <button
                  class="ingredient-chip ${active ? "active" : ""}"
                  type="button"
                  data-ingredient="${escapeHtml(normalized)}"
                  aria-pressed="${active}"
                >
                  ${escapeHtml(formatIngredient(normalized))}
                </button>
              `;
            })
            .join("")}
        </div>
      </section>
    `;
  }

  function renderSelectedIngredients() {
    const selected = Array.from(state.selectedIngredients).sort();
    elements.selectedCount.textContent = `${selected.length} selected`;

    if (!selected.length) {
      elements.selectedIngredientsList.innerHTML = `<p class="muted">No ingredients selected.</p>`;
      renderFlow();
      return;
    }

    elements.selectedIngredientsList.innerHTML = selected
      .map(
        (ingredient) => `
          <button class="selected-chip" type="button" data-ingredient="${escapeHtml(ingredient)}">
            ${escapeHtml(formatIngredient(ingredient))}
            <span aria-hidden="true">Remove</span>
          </button>
        `
      )
      .join("");
    renderFlow();
  }

  function renderResults(recipeMatches) {
    if (state.currentView === "allRecipes") {
      renderAllRecipesLibrary(recipeMatches);
      return;
    }

    if (state.currentView === "savedRecipes") {
      renderSavedRecipesLibrary(recipeMatches);
      return;
    }

    const hasSelectedIngredients = state.selectedIngredients.size > 0;

    if (!hasSelectedIngredients) {
      elements.recipeCount.textContent = "Start with ingredients";
      elements.recipeResults.innerHTML = "";
      return;
    }

    const aiAvailableCount = getAiAvailableRecipeCount();
    const totalAvailable = recipeMatches.length + aiAvailableCount;
    elements.recipeCount.textContent = aiAvailableCount ? `${totalAvailable} available` : `${recipeMatches.length} matches`;

    if (!recipeMatches.length) {
      if (aiAvailableCount) {
        if (state.aiRecipe) {
          elements.recipeResults.innerHTML = "";
          return;
        }

        elements.recipeResults.innerHTML = `
          <div class="empty-card">
            <p class="eyebrow">AI Recipe Available</p>
            <h2>1 AI recipe available</h2>
            <p>Click Cook My Recipe to create it from your selected ingredients.</p>
          </div>
        `;
        return;
      }

      elements.recipeResults.innerHTML = `
        <div class="empty-card">
          <p class="eyebrow">No matches</p>
          <h2>No recipes found</h2>
          <p>Try fewer filters or add a different ingredient.</p>
        </div>
      `;
      return;
    }

    elements.recipeResults.innerHTML = `
      <div class="recipe-grid">
        ${recipeMatches.map(renderRecipeCard).join("")}
      </div>
    `;
  }

  function renderAllRecipesLibrary(recipeMatches) {
    const groupedByCountry = countries
      .filter((country) => country.value !== "all")
      .map((country) => ({
        key: country.value,
        title: country.label,
        items: recipeMatches.filter((recipe) => recipe.country === country.value)
      }))
      .filter((group) => group.items.length);

    elements.recipeCount.textContent = `${recipeMatches.length} recipes`;
    const showLibraryIntro = !state.activeRecipeId;

    elements.recipeResults.innerHTML = `
      ${showLibraryIntro
        ? `
          <section class="library-hero panel">
            <div>
              <p class="eyebrow">Recipe Library</p>
              <h2>All recipes in Bite Fate</h2>
              <p>Browse every recipe in the app. Your ingredient matcher stays separate on the first screen.</p>
            </div>
            <button class="btn ghost" type="button" data-action="back-to-finder">Back to Finder</button>
          </section>
        `
        : ""}
      <section class="library-search panel">
        <label class="field-label" for="libraryRecipeSearch">Search all recipes</label>
        <input id="libraryRecipeSearch" class="full-input" type="search" autocomplete="off" placeholder="Search by recipe, country, or ingredient" value="${escapeHtml(state.recipeQuery)}" />
      </section>
      ${recipeMatches.length
        ? groupedByCountry
            .map(
              (group) => `
                <section class="result-group" data-group="${escapeHtml(group.key)}">
                  <div class="section-title-row">
                    <h2>${escapeHtml(group.title)}</h2>
                  </div>
                  <div class="recipe-grid">
                    ${group.items.map(renderRecipeCard).join("")}
                  </div>
                </section>
              `
            )
            .join("")
        : `
          <div class="empty-card saved-empty">
            <p class="eyebrow">No results</p>
            <h2>No recipes found</h2>
            <p>Try a different recipe name, country, or ingredient.</p>
          </div>
        `}
    `;
  }

  function renderSavedRecipesLibrary(recipeMatches) {
    elements.recipeCount.textContent = `${recipeMatches.length} saved`;

    elements.recipeResults.innerHTML = `
      <section class="library-hero panel">
        <div>
          <p class="eyebrow">Saved Recipes</p>
          <h2>Your favorite recipes</h2>
          <p>Everything you saved appears here, ready to open again.</p>
        </div>
        <button class="btn ghost" type="button" data-action="back-to-finder">Back to Finder</button>
      </section>
      ${recipeMatches.length
        ? `
          <div class="recipe-grid">
            ${recipeMatches.map(renderRecipeCard).join("")}
          </div>
        `
        : `
          <div class="empty-card saved-empty">
            <p class="eyebrow">Saved Recipes</p>
            <h2>No saved recipes</h2>
            <p>Tap Save on any recipe card, then your saved recipes will appear here.</p>
          </div>
        `}
    `;
  }

  function renderRecipeCard(recipe) {
    const favorite = state.favoriteIds.has(recipe.id);
    const missingLabel = recipe.missingIngredients.length
      ? `${recipe.missingIngredients.slice(0, 4).map(formatIngredient).join(", ")}${recipe.missingIngredients.length > 4 ? ", ..." : ""}`
      : "None";
    const matchedLabel = recipe.matchedIngredients.length
      ? recipe.matchedIngredients.slice(0, 4).map(formatIngredient).join(", ")
      : "None yet";

    return `
      <article class="recipe-card ${state.activeRecipeId === recipe.id ? "active" : ""}">
        <div class="card-topline">
          <span class="country-badge">${escapeHtml(recipe.country)}</span>
        </div>
        <h3>${escapeHtml(recipe.name)}</h3>
        <div class="meta-row">
          <span>${recipe.time} min</span>
          <span>${escapeHtml(recipe.difficulty)}</span>
          <span>${recipe.ingredients.length} items</span>
        </div>
        ${renderNutritionGrid(recipe.nutrition, "compact")}
        <div class="match-line">
          <div class="match-track" aria-hidden="true">
            <span style="width: ${recipe.matchPercent}%"></span>
          </div>
          <strong>${recipe.matchPercent}% match</strong>
        </div>
        <p class="ingredient-note"><span>Have:</span> ${escapeHtml(matchedLabel)}</p>
        <p class="ingredient-note missing"><span>Missing:</span> ${escapeHtml(missingLabel)}</p>
        <div class="tag-row">
          ${recipe.tags.slice(0, 3).map((tag) => `<span>${escapeHtml(formatTag(tag))}</span>`).join("")}
          ${renderTasteTags(recipe, 3)}
        </div>
        <div class="card-actions">
          <button class="favorite-btn recipe-save-btn ${favorite ? "active" : ""}" type="button" data-action="favorite" data-id="${escapeHtml(recipe.id)}">
            ${favorite ? "Saved" : "Save"}
          </button>
          <button class="btn primary" type="button" data-action="view" data-id="${escapeHtml(recipe.id)}">View Recipe</button>
          <button class="btn ghost" type="button" data-action="shop" data-id="${escapeHtml(recipe.id)}" ${recipe.missingIngredients.length ? "" : "disabled"}>
            Add Missing
          </button>
        </div>
      </article>
    `;
  }

  function renderRecipeDetail() {
    const recipe = getEnrichedRecipes().find((item) => item.id === state.activeRecipeId);
    const shouldHideEmptyDetail =
      !recipe &&
      (state.flowStep === "results" || state.currentView !== "finder" || !state.selectedIngredients.size);

    elements.recipeDetailPanel.hidden = shouldHideEmptyDetail;

    if (!recipe) {
      if (shouldHideEmptyDetail) {
        elements.recipeDetailPanel.innerHTML = "";
        return;
      }

      elements.recipeDetailPanel.innerHTML = `
        <div class="empty-card compact-empty">
          <p class="eyebrow">Cook</p>
          <h2>No recipe selected</h2>
          <p>Open a recipe card to see ingredients, missing items, steps, and timer.</p>
        </div>
      `;
      return;
    }

    elements.recipeDetailPanel.hidden = false;
    const favorite = state.favoriteIds.has(recipe.id);
    const nutrition = recipe.nutrition || estimateNutrition(recipe);
    const scaledNutrition = scaleNutrition(nutrition, state.servings);
    const scaledIngredients = getScaledIngredients(recipe, state.servings);
    const ingredients = renderIngredientAmountList(recipe, scaledIngredients);

    elements.recipeDetailPanel.innerHTML = `
      <div class="detail-header">
        <div>
          <p class="eyebrow">${escapeHtml(recipe.country)}</p>
          <h2>${escapeHtml(recipe.name)}</h2>
        </div>
        <button class="favorite-btn ${favorite ? "active" : ""}" type="button" data-detail-action="favorite" data-id="${escapeHtml(recipe.id)}">
          ${favorite ? "Saved" : "Save"}
        </button>
      </div>

      <div class="detail-meta">
        <span>${recipe.time} min</span>
        <span>${escapeHtml(recipe.difficulty)}</span>
        <span>${recipe.matchPercent}% match</span>
      </div>

      <div class="tag-row detail-tags">
        ${recipe.tags.map((tag) => `<span>${escapeHtml(formatTag(tag))}</span>`).join("")}
        ${renderTasteTags(recipe)}
      </div>

      ${renderServingSelector()}

      <section class="detail-section nutrition-section">
        <h3>Nutrition estimate</h3>
        ${renderNutritionGrid(scaledNutrition)}
        <p class="nutrition-note">Approximate total for ${state.servings} ${state.servings === 1 ? "serving" : "servings"}, based on common ingredient portions.</p>
      </section>

      <div class="detail-actions">
        <button class="btn primary" type="button" data-detail-action="timer-start" data-id="${escapeHtml(recipe.id)}">
          Start ${recipe.time} Min Timer
        </button>
        <button class="btn secondary" type="button" data-detail-action="shop" data-id="${escapeHtml(recipe.id)}" ${recipe.missingIngredients.length ? "" : "disabled"}>
          Add Missing Items
        </button>
      </div>

      ${renderInlineTimer(recipe)}

      <section class="detail-section">
        <h3>Exact ingredients for ${state.servings} ${state.servings === 1 ? "serving" : "servings"}</h3>
        <ul class="ingredient-detail-list">${ingredients}</ul>
      </section>

      <section class="detail-section recipe-steps-section">
        <h3>Easy Cooking Steps</h3>
        ${renderDetailedProcedure(recipe, scaledIngredients)}
      </section>
    `;
  }

  function renderServingSelector() {
    const options = [1, 2, 4, 6];

    return `
      <section class="serving-control" aria-label="Recipe quantity">
        <div>
          <p class="eyebrow">Quantity</p>
          <h3>How many servings?</h3>
        </div>
        <div class="serving-buttons">
          ${options
            .map(
              (servings) => `
                <button class="mini-btn ${state.servings === servings ? "active" : ""}" type="button" data-detail-action="servings" data-servings="${servings}">
                  ${servings}
                </button>
              `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function getScaledIngredients(recipe, servings) {
    return recipe.ingredients.map((ingredient) => {
      const normalized = normalizeIngredient(ingredient);
      const guide = ingredientAmountGuide[normalized] || { qty: 1, unit: "portion" };

      return {
        ingredient: normalized,
        label: formatIngredient(normalized),
        amount: formatAmount(guide.qty * servings, guide.unit),
        isSpice: spiceIngredients.has(normalized)
      };
    });
  }

  function renderIngredientAmountList(recipe, scaledIngredients) {
    return scaledIngredients
      .map((item) => {
        const isMissing = recipe.missingIngredients.includes(item.ingredient);

        return `
          <li class="${isMissing ? "is-missing" : "is-owned"}">
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.amount)}</strong>
            <small>${isMissing ? "Missing" : "Have"}</small>
          </li>
        `;
      })
      .join("");
  }

  function renderDetailedProcedure(recipe, scaledIngredients) {
    const prepItems = scaledIngredients
      .filter((item) => !item.isSpice || ["salt", "green chili"].includes(item.ingredient))
      .slice(0, 8);
    const prepLine = prepItems.map(formatStepAmount).join(", ");
    const measuredSteps = recipe.steps.map((step, index) => {
      const stepItems = getStepIngredients(step, scaledIngredients, index);
      const amountLine = stepItems.map(formatStepAmount).join(", ");

      return `
        <li>
          <span class="step-kicker">Step ${index + 1}</span>
          <p>${escapeHtml(formatInstruction(step))}</p>
          ${amountLine ? `<small><span>Use</span> ${escapeHtml(amountLine)}.</small>` : ""}
        </li>
      `;
    });

    return `
      <ol class="step-list detailed-steps">
        <li class="prep-step">
          <span class="step-kicker">Prep</span>
          <p>Measure everything for ${state.servings} ${state.servings === 1 ? "serving" : "servings"} before you heat the pan.</p>
          <small><span>Start with</span> ${escapeHtml(prepLine)}.</small>
        </li>
        ${measuredSteps.join("")}
      </ol>
    `;
  }

  function getStepIngredients(step, scaledIngredients, index) {
    const lowerStep = step.toLowerCase();
    const matches = scaledIngredients.filter((item) => {
      const words = item.ingredient.split(" ").filter((word) => word.length > 2);
      return lowerStep.includes(item.ingredient) || words.some((word) => lowerStep.includes(word));
    });

    if (/heat|fry|brown|cook|toast|simmer/.test(lowerStep)) {
      addStepIngredient(matches, scaledIngredients, "oil");
      addStepIngredient(matches, scaledIngredients, "butter");
    }

    if (/season|salt|pepper|spice|masala|cumin|paprika|chili/.test(lowerStep)) {
      scaledIngredients.filter((item) => item.isSpice).forEach((item) => addStepIngredient(matches, scaledIngredients, item.ingredient));
    }

    if (/marinate|yogurt|lemon/.test(lowerStep)) {
      ["yogurt", "lemon", "garlic", "ginger", "salt", "pepper", "turmeric", "garam masala", "red chili powder"].forEach((ingredient) =>
        addStepIngredient(matches, scaledIngredients, ingredient)
      );
    }

    if (/serve|layer|rice|bread|tortilla/.test(lowerStep)) {
      ["rice", "bread", "tortilla", "coriander", "mint", "lemon"].forEach((ingredient) =>
        addStepIngredient(matches, scaledIngredients, ingredient)
      );
    }

    if (!matches.length && index === 0) {
      scaledIngredients.slice(0, 4).forEach((item) => matches.push(item));
    }

    return matches.slice(0, 7);
  }

  function addStepIngredient(matches, scaledIngredients, ingredient) {
    const found = scaledIngredients.find((item) => item.ingredient === ingredient);

    if (found && !matches.some((item) => item.ingredient === found.ingredient)) {
      matches.push(found);
    }
  }

  function formatStepAmount(item) {
    return `${item.amount} ${item.label}`;
  }

  function formatAmount(value, unit) {
    const pluralUnits = new Set(["egg", "slice", "piece", "medium", "clove", "pod", "leaf", "stalk", "portion"]);
    const roundedValue = unit === "g" ? Math.round(value / 5) * 5 : value;
    const label = formatQuantityNumber(roundedValue);
    const finalUnit = pluralUnits.has(unit) && roundedValue !== 1 ? `${unit}s` : unit;

    return `${label} ${finalUnit}`;
  }

  function formatQuantityNumber(value) {
    const rounded = Math.round(value * 8) / 8;
    const whole = Math.floor(rounded);
    const fraction = rounded - whole;
    const fractions = {
      0.125: "1/8",
      0.25: "1/4",
      0.375: "3/8",
      0.5: "1/2",
      0.625: "5/8",
      0.75: "3/4",
      0.875: "7/8"
    };

    if (!fraction) {
      return String(whole);
    }

    const fractionText = fractions[Number(fraction.toFixed(3))] || String(rounded);
    return whole ? `${whole} ${fractionText}` : fractionText;
  }

  function renderInlineTimer(recipe) {
    const isActiveTimer = state.timer.recipeId === recipe.id && state.timer.totalSeconds > 0;
    const displaySeconds = isActiveTimer ? state.timer.remainingSeconds : recipe.time * 60;
    const timerStatus = isActiveTimer
      ? state.timer.isPaused ? "Paused" : `Timing ${escapeHtml(recipe.name)}`
      : "Ready when you start cooking";

    return `
      <section class="inline-timer" aria-label="Cooking timer">
        <div class="inline-timer-info">
          <span>Cooking Timer</span>
          <strong>${formatTime(displaySeconds)}</strong>
          <small>${timerStatus}</small>
        </div>
        <div class="inline-timer-actions">
          <button class="mini-btn" type="button" data-detail-action="timer-pause" data-id="${escapeHtml(recipe.id)}" ${isActiveTimer ? "" : "disabled"}>
            ${state.timer.isPaused ? "Resume" : "Pause"}
          </button>
          <button class="mini-btn" type="button" data-detail-action="timer-reset" data-id="${escapeHtml(recipe.id)}" ${isActiveTimer ? "" : "disabled"}>
            Reset
          </button>
        </div>
      </section>
    `;
  }

  function renderShoppingList() {
    if (!state.shoppingList.length) {
      elements.shoppingList.innerHTML = `<li class="empty-list-item">No shopping items.</li>`;
      return;
    }

    elements.shoppingList.innerHTML = state.shoppingList
      .map(
        (item) => `
          <li class="${item.bought ? "bought" : ""}">
            <label>
              <input type="checkbox" data-action="toggle-shopping" data-id="${escapeHtml(item.id)}" ${item.bought ? "checked" : ""} />
              <span>${escapeHtml(formatIngredient(item.name))}</span>
            </label>
            <button type="button" data-action="remove-shopping" data-id="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)}">Remove</button>
          </li>
        `
      )
      .join("");
  }

  function renderFavorites() {
    const favorites = recipes.filter((recipe) => state.favoriteIds.has(recipe.id));
    elements.favoriteCount.textContent = `${favorites.length} saved`;

    if (!favorites.length) {
      elements.favoritesList.innerHTML = `<p class="muted">No favorites saved.</p>`;
      return;
    }

    elements.favoritesList.innerHTML = favorites
      .map(
        (recipe) => `
          <article class="favorite-row">
            <button type="button" data-action="open-favorite" data-id="${escapeHtml(recipe.id)}">
              <strong>${escapeHtml(recipe.name)}</strong>
              <span>${recipe.time} min | ${escapeHtml(recipe.country)}</span>
            </button>
            <button class="remove-favorite" type="button" data-action="remove-favorite" data-id="${escapeHtml(recipe.id)}" aria-label="Remove ${escapeHtml(recipe.name)}">
              Remove
            </button>
          </article>
        `
      )
      .join("");
  }

  function getEnrichedRecipes() {
    const selected = state.selectedIngredients;

    return recipes.map((recipe) => {
      const matchedIngredients = recipe.ingredients.filter((ingredient) => selected.has(normalizeIngredient(ingredient)));
      const missingIngredients = recipe.ingredients.filter((ingredient) => !selected.has(normalizeIngredient(ingredient)));
      const matchPercent = Math.round((matchedIngredients.length / recipe.ingredients.length) * 100);
      let status = "needMore";

      if (matchPercent === 100) {
        status = "canMake";
      } else if (matchPercent >= 60) {
        status = "almost";
      }

      return {
        ...recipe,
        matchedIngredients,
        missingIngredients,
        matchPercent,
        status,
        nutrition: estimateNutrition(recipe)
      };
    });
  }

  function getFilteredRecipes() {
    const query = state.recipeQuery;

    return getEnrichedRecipes()
      .filter(recipeUsesSelectedIngredients)
      .filter((recipe) => state.countryFilter === "all" || recipe.country === state.countryFilter)
      .filter((recipe) => state.difficultyFilter === "all" || recipe.difficulty === state.difficultyFilter)
      .filter((recipe) => state.timeFilter === "all" || recipe.time <= Number(state.timeFilter))
      .filter((recipe) => {
        if (state.ovenFilter === "oven") {
          return recipeNeedsOven(recipe);
        }

        if (state.ovenFilter === "no-oven") {
          return !recipeNeedsOven(recipe);
        }

        return true;
      })
      .filter((recipe) => Array.from(state.activeModes).every((modeId) => {
        const mode = modes.find((item) => item.id === modeId);
        return mode ? mode.test(recipe) : true;
      }))
      .filter((recipe) => {
        const preference = getTastePreference(state.activeTaste);
        return !preference || preference.id === "all" || preference.test(recipe);
      })
      .filter((recipe) => {
        if (!query) {
          return true;
        }

        return getRecipeSearchText(recipe).includes(query);
      })
      .sort((a, b) => {
        if (b.matchPercent !== a.matchPercent) {
          return b.matchPercent - a.matchPercent;
        }

        if (a.missingIngredients.length !== b.missingIngredients.length) {
          return a.missingIngredients.length - b.missingIngredients.length;
        }

        return a.time - b.time;
      });
  }

  function recipeUsesSelectedIngredients(recipe) {
    if (!state.selectedIngredients.size) {
      return true;
    }

    if (!recipe.matchedIngredients.length) {
      return false;
    }

    if (!recipe.missingIngredients.length) {
      return true;
    }

    return recipe.matchPercent >= 35 || recipe.matchedIngredients.length >= 3;
  }

  function getRecipesForCurrentView() {
    if (state.currentView === "allRecipes") {
      return getAllRecipesForLibrary();
    }

    if (state.currentView === "savedRecipes") {
      return getSavedRecipesForLibrary();
    }

    return getFilteredRecipes();
  }

  function getAiAvailableRecipeCount() {
    if (state.currentView !== "finder" || !state.selectedIngredients.size) {
      return 0;
    }

    return state.aiRecipe || hasAiAccess() ? 1 : 0;
  }

  function getAllRecipesForLibrary() {
    return filterRecipesByQuery(getEnrichedRecipes()).sort((a, b) => {
      if (a.country !== b.country) {
        return a.country.localeCompare(b.country);
      }

      return a.name.localeCompare(b.name);
    });
  }

  function getSavedRecipesForLibrary() {
    return filterRecipesByQuery(getEnrichedRecipes())
      .filter((recipe) => state.favoriteIds.has(recipe.id))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  function filterRecipesByQuery(recipeList) {
    const query = state.recipeQuery;

    if (!query) {
      return recipeList;
    }

    return recipeList.filter((recipe) => getRecipeSearchText(recipe).includes(query));
  }

  function getRecipeSearchText(recipe) {
    const tasteLabels = getRecipeTastePreferences(recipe).map((preference) => preference.label);

    return [
      recipe.name,
      recipe.country,
      recipe.difficulty,
      ...recipe.tags,
      ...tasteLabels,
      ...recipe.ingredients
    ].join(" ").toLowerCase();
  }

  function recipeNeedsOven(recipe) {
    const tags = recipe.tags || [];
    const steps = recipe.steps || [];

    return tags.includes("oven") || steps.some((step) => /\boven\b|\bbake\b|\bbaked\b|\broast\b|\broasted\b/i.test(step));
  }

  function handleIngredientClick(event) {
    const button = event.target.closest("[data-ingredient]");

    if (!button) {
      return;
    }

    toggleIngredient(button.dataset.ingredient);
  }

  function handleSelectedIngredientClick(event) {
    const button = event.target.closest("[data-ingredient]");

    if (!button) {
      return;
    }

    toggleIngredient(button.dataset.ingredient);
  }

  function addCustomIngredient() {
    const ingredient = normalizeIngredient(elements.customIngredientInput.value);

    if (!ingredient) {
      return;
    }

    state.selectedIngredients.add(ingredient);
    state.currentView = "finder";
    elements.customIngredientInput.value = "";
    saveSelectedIngredients();
    renderIngredientGroups();
    renderProducePicker();
    renderSelectedIngredients();
    renderResultsAndDetail();
  }

  function toggleProducePicker() {
    state.producePickerOpen = !state.producePickerOpen;
    renderProducePicker();
  }

  function handleProducePickerClick(event) {
    const button = event.target.closest("[data-produce]");

    if (!button) {
      return;
    }

    toggleIngredient(button.dataset.produce);
  }

  function handleModeClick(event) {
    const actionButton = event.target.closest("[data-mode-action]");

    if (actionButton && actionButton.dataset.modeAction === "more") {
      state.showMoreModes = !state.showMoreModes;
      renderModeFilters();
      syncModeButtons();
      return;
    }

    const button = event.target.closest("[data-mode]");

    if (!button) {
      return;
    }

    const mode = button.dataset.mode;

    if (state.activeModes.has(mode)) {
      state.activeModes.delete(mode);
    } else {
      state.activeModes.add(mode);
    }

    syncModeButtons();
    renderResultsAndDetail();
  }

  function handleTasteClick(event) {
    const actionButton = event.target.closest("[data-taste-action]");

    if (actionButton && actionButton.dataset.tasteAction === "more") {
      state.showMoreTastes = !state.showMoreTastes;
      renderTasteFilters();
      syncTasteButtons();
      return;
    }

    const button = event.target.closest("[data-taste]");

    if (!button) {
      return;
    }

    const taste = button.dataset.taste;
    state.activeTaste = state.activeTaste === taste || taste === "all" ? "all" : taste;
    localStorage.setItem(STORAGE_KEYS.taste, state.activeTaste);
    syncTasteButtons();
    renderResultsAndDetail();
  }

  function handleFlowClick(event) {
    const actionButton = event.target.closest("[data-flow-action]");

    if (!actionButton) {
      return;
    }

    const action = actionButton.dataset.flowAction;

    if (action === "next-options") {
      if (!state.selectedIngredients.size) {
        focusPantryStart();
        return;
      }

      goToFlowStep("options");
    }

    if (action === "back-ingredients") {
      goToFlowStep("ingredients");
    }

    if (action === "back-options") {
      goToFlowStep("options");
    }

    if (action === "cook") {
      startCookingFlow();
    }
  }

  function handleRecipeResultClick(event) {
    const actionButton = event.target.closest("[data-action]");

    if (event.target.matches("#libraryRecipeSearch")) {
      return;
    }

    if (!actionButton) {
      return;
    }

    const recipeId = actionButton.dataset.id;

    if (actionButton.dataset.action === "view") {
      openRecipe(recipeId);
    }

    if (actionButton.dataset.action === "favorite") {
      toggleFavorite(recipeId);
    }

    if (actionButton.dataset.action === "shop") {
      addRecipeMissingToShopping(recipeId);
    }

    if (actionButton.dataset.action === "focus-pantry") {
      focusPantryStart();
    }

    if (actionButton.dataset.action === "back-to-finder") {
      state.currentView = "finder";
      state.flowStep = state.selectedIngredients.size ? "results" : "ingredients";
      updateRecipeSearch("");
      renderResultsAndDetail();
      renderFlow();
      scrollContentTop();
    }
  }

  function handleRecipeResultsInput(event) {
    if (!event.target.matches("#libraryRecipeSearch")) {
      return;
    }

    updateRecipeSearch(event.target.value, { clearAiRecipe: true, syncInput: true });
    renderResultsAndDetail();
    renderAiPanel();
  }

  function handleRecipeDetailClick(event) {
    const actionButton = event.target.closest("[data-detail-action]");

    if (!actionButton) {
      return;
    }

    const recipeId = actionButton.dataset.id;
    const action = actionButton.dataset.detailAction;

    if (action === "favorite") {
      toggleFavorite(recipeId);
    }

    if (action === "shop") {
      addRecipeMissingToShopping(recipeId);
    }

    if (action === "servings") {
      state.servings = clampNumber(actionButton.dataset.servings, 1, 12, 2);
      renderRecipeDetail();
    }

    if (action === "timer-start") {
      const recipe = recipes.find((item) => item.id === recipeId);
      if (recipe) {
        startTimer(recipe);
      }
    }

    if (action === "timer-pause") {
      toggleTimerPause(recipeId);
    }

    if (action === "timer-reset") {
      resetTimer();
    }
  }

  function handleShoppingClick(event) {
    const target = event.target.closest("[data-action]");

    if (!target) {
      return;
    }

    const id = target.dataset.id;

    if (target.dataset.action === "toggle-shopping") {
      state.shoppingList = state.shoppingList.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      );
    }

    if (target.dataset.action === "remove-shopping") {
      state.shoppingList = state.shoppingList.filter((item) => item.id !== id);
    }

    saveShoppingList();
    renderShoppingList();
  }

  function handleFavoriteClick(event) {
    const target = event.target.closest("[data-action]");

    if (!target) {
      return;
    }

    const recipeId = target.dataset.id;

    if (target.dataset.action === "open-favorite") {
      openRecipe(recipeId);
    }

    if (target.dataset.action === "remove-favorite") {
      toggleFavorite(recipeId);
    }
  }

  function handleAiRecipeClick(event) {
    const target = event.target.closest("[data-ai-action]");

    if (!target || !state.aiRecipe) {
      return;
    }

    if (target.dataset.aiAction === "shop") {
      state.aiRecipe.missingIngredients.forEach(addShoppingItem);
    }

    if (target.dataset.aiAction === "copy") {
      copyAiRecipe();
    }
  }

  function addManualShoppingItem() {
    const item = normalizeIngredient(elements.manualShoppingInput.value);

    if (!item) {
      return;
    }

    addShoppingItem(item);
    elements.manualShoppingInput.value = "";
  }

  function removeCustomIngredients() {
    Array.from(state.selectedIngredients).forEach((ingredient) => {
      if (!allKnownIngredients.has(ingredient)) {
        state.selectedIngredients.delete(ingredient);
      }
    });

    saveSelectedIngredients();
    renderProducePicker();
    renderSelectedIngredients();
    renderResultsAndDetail();
  }

  function clearSelectedIngredients() {
    state.selectedIngredients.clear();
    state.currentView = "finder";
    saveSelectedIngredients();
    renderIngredientGroups();
    renderProducePicker();
    renderSelectedIngredients();
    renderResultsAndDetail();
  }

  function openRecipe(recipeId) {
    state.activeRecipeId = recipeId;
    renderResultsAndDetail();
    scrollRecipeDetailIntoView();
  }

  function scrollRecipeDetailIntoView() {
    window.requestAnimationFrame(() => {
      elements.recipeDetailPanel.focus({ preventScroll: true });
      elements.recipeDetailPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

  function goToFlowStep(step) {
    state.flowStep = step;
    state.currentView = step === "results" && ["allRecipes", "savedRecipes"].includes(state.currentView) ? state.currentView : "finder";
    renderResultsAndDetail();
    renderAiPanel();
    renderFlow();
    scrollFlowTop();
  }

  async function startCookingFlow() {
    if (state.aiBusy) {
      return;
    }

    if (!state.selectedIngredients.size) {
      goToFlowStep("ingredients");
      focusPantryStart();
      return;
    }

    const canCreateAiRecipe = hasAiAccess();
    state.currentView = "finder";
    state.flowStep = "cooking";
    state.aiRecipe = null;
    state.aiMessage = "";
    renderResultsAndDetail();
    renderAiPanel();
    renderFlow();
    scrollFlowTop();

    const startedAt = Date.now();
    if (canCreateAiRecipe) {
      await generateAiRecipe("pantry", { stayInFlow: true, skipScroll: true });
    } else {
      await sleep(900);
    }
    const remainingAnimationTime = Math.max(0, 1600 - (Date.now() - startedAt));

    if (remainingAnimationTime) {
      await sleep(remainingAnimationTime);
    }

    state.flowStep = "results";
    renderResultsAndDetail();
    renderAiPanel();
    renderFlow();
    scrollFlowTop();
  }

  function openRandomRecipe() {
    const visibleRecipes = getFilteredRecipes();
    const pool = visibleRecipes.length ? visibleRecipes : getEnrichedRecipes();
    const randomRecipe = pool[Math.floor(Math.random() * pool.length)];

    if (randomRecipe) {
      openRecipe(randomRecipe.id);
    }
  }

  function scrollAiPanelIntoView() {
    window.requestAnimationFrame(() => {
      document.getElementById("aiPanel").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

  function scrollFlowTop() {
    window.requestAnimationFrame(() => {
      elements.flowProgress.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

  function showAllRecipesScreen() {
    state.currentView = state.currentView === "allRecipes" ? "finder" : "allRecipes";
    state.flowStep = state.currentView === "allRecipes" ? "results" : state.selectedIngredients.size ? "results" : "ingredients";
    state.activeRecipeId = null;
    renderResultsAndDetail();
    renderFlow();
    scrollContentTop();
  }

  function showSavedRecipesScreen() {
    state.currentView = state.currentView === "savedRecipes" ? "finder" : "savedRecipes";
    state.flowStep = state.currentView === "savedRecipes" ? "results" : state.selectedIngredients.size ? "results" : "ingredients";
    state.activeRecipeId = null;
    renderResultsAndDetail();
    renderFlow();
    scrollContentTop();
  }

  function syncViewButtons() {
    elements.allRecipesButton.textContent = state.currentView === "allRecipes" ? "Back to Finder" : "All Recipes";
    elements.savedRecipesButton.textContent = state.currentView === "savedRecipes" ? "Back to Finder" : "Saved Recipes";
    elements.allRecipesButton.classList.toggle("active", state.currentView === "allRecipes");
    elements.savedRecipesButton.classList.toggle("active", state.currentView === "savedRecipes");
    document.body.dataset.view = state.currentView;
  }

  function scrollContentTop() {
    window.requestAnimationFrame(() => {
      document.querySelector(".content-area").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

  function focusPantryStart() {
    window.requestAnimationFrame(() => {
      document.querySelector(".pantry-panel").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
      document.querySelector(".pantry-panel").classList.add("pantry-pulse");
      elements.customIngredientInput.focus({ preventScroll: true });

      window.setTimeout(() => {
        document.querySelector(".pantry-panel").classList.remove("pantry-pulse");
      }, 1400);
    });
  }

  async function detectAiBackend() {
    if (!["http:", "https:"].includes(window.location.protocol)) {
      setAiSourceFromKey();
      return;
    }

    try {
      const response = await fetch("/api/ai-status", {
        headers: { Accept: "application/json" },
        cache: "no-store"
      });

      if (!response.ok) {
        setAiSourceFromKey();
        return;
      }

      const status = await response.json();
      state.aiBackendReady = Boolean(status.configured);
      state.aiSource = state.aiBackendReady ? "server" : state.aiKey ? "browser" : "none";
    } catch (error) {
      setAiSourceFromKey();
    }

    renderAiAccess();
    renderAiPanel();
    renderResultsAndDetail();
    renderFlow();
  }

  function setAiSourceFromKey() {
    state.aiBackendReady = false;
    state.aiSource = state.aiKey ? "browser" : "none";
    renderAiAccess();
    renderAiPanel();
    renderResultsAndDetail();
    renderFlow();
  }

  function saveGeminiKey() {
    const key = elements.geminiKeyInput.value.trim();

    if (!key) {
      state.aiMessage = "Paste a Gemini API key first.";
      renderAiPanel();
      return;
    }

    state.aiKey = key;
    state.aiSource = "browser";
    localStorage.setItem(STORAGE_KEYS.geminiKey, key);
    state.aiMessage = "";
    renderAiAccess();
    renderAiPanel();
    renderResultsAndDetail();
    renderFlow();
  }

  function clearGeminiKey() {
    state.aiKey = "";
    localStorage.removeItem(STORAGE_KEYS.geminiKey);
    elements.geminiKeyInput.value = "";
    state.aiSource = state.aiBackendReady ? "server" : "none";
    state.aiMessage = "";
    renderAiAccess();
    renderAiPanel();
    renderResultsAndDetail();
    renderFlow();
  }

  async function generateAiRecipe(mode, options = {}) {
    if (state.aiBusy) {
      return;
    }

    if (!hasAiAccess()) {
      state.aiMessage = "Add a Gemini API key in the header first.";
      renderAiPanel();
      return;
    }

    if (mode === "pantry" && !state.selectedIngredients.size) {
      state.aiMessage = "Select at least one pantry ingredient first.";
      renderAiPanel();
      return;
    }

    state.aiBusy = true;
    state.aiMessage = "";
    state.aiRecipe = null;
    renderAiPanel();
    renderFlow();

    if (!options.skipScroll) {
      scrollAiPanelIntoView();
    }

    try {
      const prompt = buildAiRecipePrompt(mode);
      const text = state.aiSource === "server"
        ? await generateWithServer(prompt)
        : await generateWithBrowserKey(prompt);
      state.aiRecipe = normalizeAiRecipe(parseAiJson(text));
    } catch (error) {
      state.aiMessage = error.message || "Gemini could not generate a recipe right now.";
    } finally {
      state.aiBusy = false;
      renderAiAccess();
      renderAiPanel();
      renderFlow();
    }
  }

  function toggleIngredient(ingredient) {
    const normalized = normalizeIngredient(ingredient);

    if (state.selectedIngredients.has(normalized)) {
      state.selectedIngredients.delete(normalized);
    } else {
      state.selectedIngredients.add(normalized);
    }

    state.currentView = "finder";
    saveSelectedIngredients();
    renderIngredientGroups();
    renderProducePicker();
    renderSelectedIngredients();
    renderResultsAndDetail();
  }

  function syncModeButtons() {
    document.querySelectorAll("[data-mode]").forEach((button) => {
      const active = state.activeModes.has(button.dataset.mode);
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function syncTasteButtons() {
    document.querySelectorAll("[data-taste]").forEach((button) => {
      const active = state.activeTaste === button.dataset.taste;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function toggleFavorite(recipeId) {
    if (state.favoriteIds.has(recipeId)) {
      state.favoriteIds.delete(recipeId);
    } else {
      state.favoriteIds.add(recipeId);
    }

    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(Array.from(state.favoriteIds)));
    renderResultsAndDetail();
    renderFavorites();
  }

  function addRecipeMissingToShopping(recipeId) {
    const recipe = getEnrichedRecipes().find((item) => item.id === recipeId);

    if (!recipe) {
      return;
    }

    recipe.missingIngredients.forEach(addShoppingItem);
  }

  function addShoppingItem(name) {
    const normalized = normalizeIngredient(name);
    const exists = state.shoppingList.some((item) => normalizeIngredient(item.name) === normalized);

    if (!normalized || exists) {
      return;
    }

    state.shoppingList.push({
      id: createId(normalized),
      name: normalized,
      bought: false
    });

    saveShoppingList();
    renderShoppingList();
  }

  function clearShoppingList() {
    state.shoppingList = [];
    saveShoppingList();
    renderShoppingList();
  }

  function hasAiAccess() {
    return (state.aiSource === "server" && state.aiBackendReady) || Boolean(state.aiKey);
  }

  function buildAiRecipePrompt(mode) {
    const selectedIngredients = Array.from(state.selectedIngredients).sort();
    const ingredientPool = selectedIngredients.length ? selectedIngredients : getSurpriseIngredients();
    const activeModeLabels = Array.from(state.activeModes)
      .map((modeId) => modes.find((item) => item.id === modeId)?.label)
      .filter(Boolean);
    const tastePreference = getTastePreference(state.activeTaste);
    const countryFocus = state.countryFilter === "all" ? "any country" : state.countryFilter;
    const difficulty = state.difficultyFilter === "all" ? "any difficulty" : state.difficultyFilter;
    const cookTime = state.timeFilter === "all" ? "flexible" : `${state.timeFilter} minutes or less`;
    const ovenUse = state.ovenFilter === "oven" ? "must use an oven" : state.ovenFilter === "no-oven" ? "must not require an oven" : "any method";
    const desiredRecipe = state.recipeRequest.trim();
    const generationStyle = desiredRecipe
      ? `requested recipe from search: ${desiredRecipe}`
      : mode === "surprise" ? "creative surprise, still realistic for home cooking" : "best pantry match";

    return `
You are the AI chef inside a recipe app called Bite Fate.
Create one original, practical recipe from the user's guided choices.
Use every choice below as useful context. Make the selected pantry ingredients the main idea, and only add up to 3 missing common ingredients if needed.
If the user searched for a desired recipe, create that specific recipe or the closest realistic home-cook version of it. Do not ignore the searched recipe name.
The recipe should feel personal, beginner-friendly, and realistic for home cooking.

User data from the app:
- Selected pantry ingredients: ${ingredientPool.join(", ")}
- Desired recipe from search box: ${desiredRecipe || "none"}
- Generation style: ${generationStyle}
- Country focus: ${countryFocus}
- Difficulty preference: ${difficulty}
- Cook time preference: ${cookTime}
- Oven preference: ${ovenUse}
- Taste preference: ${tastePreference && tastePreference.id !== "all" ? tastePreference.label : "any taste"}
- Cooking modes: ${activeModeLabels.length ? activeModeLabels.join(", ") : "none selected"}

Return only valid JSON. No markdown. No extra text.
Use this exact shape:
{
  "name": "Recipe name",
  "country": "Country or style",
  "shortIntro": "One short sentence about the dish.",
  "time": 20,
  "difficulty": "Easy",
  "taste": "Spicy",
  "ingredients": ["ingredient 1", "ingredient 2"],
  "missingIngredients": ["missing item"],
  "nutrition": {
    "calories": 420,
    "protein": 24,
    "fat": 16,
    "carbs": 45,
    "sugar": 8
  },
  "steps": ["step 1", "step 2", "step 3"],
  "tips": ["tip 1", "tip 2"]
}

Nutrition is an approximate per-serving estimate. Keep ingredients lowercase. Keep each step beginner-friendly, start every step sentence with a capital letter, and include useful cooking details like heat level, order, texture cues, and when to add seasoning. Do not include unsafe food advice.
When a desired recipe is provided, make the JSON "name" clearly match that requested dish and adapt it around the selected pantry ingredients.
    `.trim();
  }

  function getSurpriseIngredients() {
    const pool = Object.values(ingredientCatalog).flat().filter(Boolean);
    const shuffled = [...new Set(pool)].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 7);
  }

  async function generateWithServer(prompt) {
    const response = await fetch("/api/generate-recipe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({ prompt })
    });

    const payload = await readJsonResponse(response);
    return payload.text || "";
  }

  async function generateWithBrowserKey(prompt) {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(state.aiKey)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(createGeminiRequest(prompt))
    });

    const payload = await readJsonResponse(response);
    return extractGeminiText(payload);
  }

  function createGeminiRequest(prompt) {
    return {
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.85,
        responseMimeType: "application/json"
      }
    };
  }

  async function readJsonResponse(response) {
    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      const message = payload.error?.message || payload.message || "The AI request failed.";
      throw new Error(message);
    }

    return payload;
  }

  function extractGeminiText(payload) {
    const parts = payload.candidates?.[0]?.content?.parts || [];
    const text = parts.map((part) => part.text || "").join("\n").trim();

    if (!text) {
      throw new Error("Gemini returned an empty recipe.");
    }

    return text;
  }

  function parseAiJson(text) {
    const trimmed = text.trim();
    const cleaned = trimmed
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    const jsonStart = cleaned.indexOf("{");
    const jsonEnd = cleaned.lastIndexOf("}");

    if (jsonStart === -1 || jsonEnd === -1) {
      throw new Error("The AI response was not a recipe JSON.");
    }

    try {
      return JSON.parse(cleaned.slice(jsonStart, jsonEnd + 1));
    } catch (error) {
      throw new Error("The AI recipe could not be read. Try again.");
    }
  }

  function normalizeAiRecipe(recipe) {
    const selected = Array.from(state.selectedIngredients);
    const ingredients = cleanList(recipe.ingredients).slice(0, 12);
    const normalizedIngredients = ingredients.length ? ingredients : selected;
    const missingIngredients = cleanList(recipe.missingIngredients)
      .filter((ingredient) => !selected.includes(normalizeIngredient(ingredient)))
      .slice(0, 5);
    const steps = cleanList(recipe.steps).slice(0, 8);
    const tips = cleanList(recipe.tips).slice(0, 4);
    const time = clampNumber(recipe.time, 5, 90, 25);
    const fallbackNutrition = estimateNutrition({ ingredients: normalizedIngredients, time });

    return {
      name: String(recipe.name || "AI Pantry Recipe").slice(0, 80),
      country: String(recipe.country || state.countryFilter || "Global").slice(0, 40),
      shortIntro: String(recipe.shortIntro || "A fresh recipe generated from your pantry.").slice(0, 180),
      time,
      difficulty: ["Easy", "Medium", "Hard"].includes(recipe.difficulty) ? recipe.difficulty : "Easy",
      taste: String(recipe.taste || "Savory").slice(0, 30),
      ingredients: normalizedIngredients,
      missingIngredients,
      nutrition: normalizeNutrition(recipe.nutrition, fallbackNutrition),
      steps: steps.length ? steps : ["Prepare the ingredients.", "Cook everything until done.", "Taste and adjust seasoning."],
      tips: tips.length ? tips : ["Use what you have and adjust seasoning slowly."]
    };
  }

  function cleanList(value) {
    return Array.isArray(value)
      ? value.map((item) => String(item || "").trim()).filter(Boolean)
      : [];
  }

  function clampNumber(value, min, max, fallback) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      return fallback;
    }

    return Math.min(max, Math.max(min, Math.round(number)));
  }

  function normalizeNutrition(value, fallback) {
    const nutrition = value && typeof value === "object" ? value : {};

    return {
      calories: clampNumber(nutrition.calories, 0, 2000, fallback.calories),
      protein: clampNumber(nutrition.protein, 0, 200, fallback.protein),
      fat: clampNumber(nutrition.fat ?? nutrition.fats, 0, 200, fallback.fat),
      carbs: clampNumber(nutrition.carbs ?? nutrition.carbohydrates, 0, 250, fallback.carbs),
      sugar: clampNumber(nutrition.sugar, 0, 150, fallback.sugar)
    };
  }

  function copyAiRecipe() {
    const recipe = state.aiRecipe;

    if (!recipe) {
      return;
    }

    const nutrition = recipe.nutrition || estimateNutrition(recipe);
    const text = [
      recipe.name,
      `${recipe.time} min | ${recipe.difficulty} | ${recipe.taste}`,
      "",
      "Nutrition estimate per serving:",
      `Calories: ${nutrition.calories} kcal`,
      `Protein: ${nutrition.protein} g`,
      `Fat: ${nutrition.fat} g`,
      `Carbs: ${nutrition.carbs} g`,
      `Sugar: ${nutrition.sugar} g`,
      "",
      "Ingredients:",
      ...recipe.ingredients.map((ingredient) => `- ${formatIngredient(ingredient)}`),
      "",
      "Steps:",
      ...recipe.steps.map((step, index) => `${index + 1}. ${formatInstruction(step)}`)
    ].join("\n");

    navigator.clipboard?.writeText(text);
  }

  function startTimer(recipe) {
    stopTimerInterval();
    state.timer.totalSeconds = recipe.time * 60;
    state.timer.remainingSeconds = recipe.time * 60;
    state.timer.recipeId = recipe.id;
    state.timer.recipeName = recipe.name;
    state.timer.isPaused = false;
    state.timer.intervalId = window.setInterval(tickTimer, 1000);
    renderRecipeDetail();
  }

  function tickTimer() {
    if (state.timer.isPaused) {
      return;
    }

    state.timer.remainingSeconds -= 1;

    if (state.timer.remainingSeconds <= 0) {
      state.timer.remainingSeconds = 0;
      state.timer.recipeName = "Done";
      stopTimerInterval();
    }

    renderRecipeDetail();
  }

  function toggleTimerPause(recipeId) {
    if (!state.timer.totalSeconds || state.timer.recipeId !== recipeId) {
      return;
    }

    state.timer.isPaused = !state.timer.isPaused;
    renderRecipeDetail();
  }

  function resetTimer() {
    stopTimerInterval();
    state.timer.totalSeconds = 0;
    state.timer.remainingSeconds = 0;
    state.timer.recipeId = null;
    state.timer.recipeName = "";
    state.timer.isPaused = false;
    renderRecipeDetail();
  }

  function stopTimerInterval() {
    if (state.timer.intervalId) {
      window.clearInterval(state.timer.intervalId);
    }

    state.timer.intervalId = null;
  }

  function saveSelectedIngredients() {
    localStorage.removeItem(STORAGE_KEYS.ingredients);
  }

  function saveShoppingList() {
    localStorage.setItem(STORAGE_KEYS.shopping, JSON.stringify(state.shoppingList));
  }

  function loadArray(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) {
      return [];
    }
  }

  function normalizeIngredient(value) {
    const normalized = String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return aliases[normalized] || normalized;
  }

  function formatIngredient(value) {
    return String(value)
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  function formatInstruction(value) {
    const text = String(value || "")
      .replace(/\s+/g, " ")
      .trim();

    if (!text) {
      return "";
    }

    const capitalized = text.replace(/(^|[.!?]\s+)([a-z])/g, (match, prefix, letter) => `${prefix}${letter.toUpperCase()}`);
    return /[.!?]$/.test(capitalized) ? capitalized : `${capitalized}.`;
  }

  function formatTag(value) {
    return formatIngredient(String(value).replace(/-/g, " "));
  }

  function getSavedTastePreference() {
    const savedTaste = localStorage.getItem(STORAGE_KEYS.taste) || "all";
    return tastePreferences.some((preference) => preference.id === savedTaste) ? savedTaste : "all";
  }

  function getTastePreference(tasteId) {
    return tastePreferences.find((preference) => preference.id === tasteId);
  }

  function getRecipeTastePreferences(recipe) {
    return tastePreferences.filter((preference) => {
      if (preference.id === "all" || typeof preference.test !== "function") {
        return false;
      }

      try {
        return preference.test(recipe);
      } catch (error) {
        return false;
      }
    });
  }

  function renderTasteTags(recipe, limit) {
    const preferences = getRecipeTastePreferences(recipe);
    const visiblePreferences = Number.isFinite(limit) ? preferences.slice(0, limit) : preferences;

    return visiblePreferences
      .map((preference) => `<span class="taste-tag">${escapeHtml(preference.label)}</span>`)
      .join("");
  }

  function renderNutritionGrid(nutrition, variant) {
    const items = [
      ["Calories", `${nutrition.calories}`, "kcal"],
      ["Protein", `${nutrition.protein}`, "g"],
      ["Fat", `${nutrition.fat}`, "g"],
      ["Carbs", `${nutrition.carbs}`, "g"],
      ["Sugar", `${nutrition.sugar}`, "g"]
    ];

    return `
      <div class="nutrition-grid ${variant === "compact" ? "compact" : ""}">
        ${items
          .map(
            ([label, value, unit]) => `
              <span class="nutrition-chip">
                <small>${label}</small>
                <strong>${value}<em>${unit}</em></strong>
              </span>
            `
          )
          .join("")}
      </div>
    `;
  }

  function scaleNutrition(nutrition, servings) {
    const multiplier = clampNumber(servings, 1, 12, 1);

    return {
      calories: Math.round((nutrition.calories || 0) * multiplier),
      protein: Math.round((nutrition.protein || 0) * multiplier),
      fat: Math.round((nutrition.fat || 0) * multiplier),
      carbs: Math.round((nutrition.carbs || 0) * multiplier),
      sugar: Math.round((nutrition.sugar || 0) * multiplier)
    };
  }

  function estimateNutrition(recipe) {
    const totals = recipe.ingredients.reduce(
      (sum, ingredient) => {
        const nutrition = nutritionLookup[normalizeIngredient(ingredient)] || { calories: 18, protein: 0, fat: 0, carbs: 3, sugar: 1 };

        sum.calories += nutrition.calories;
        sum.protein += nutrition.protein;
        sum.fat += nutrition.fat;
        sum.carbs += nutrition.carbs;
        sum.sugar += nutrition.sugar;
        return sum;
      },
      { calories: 0, protein: 0, fat: 0, carbs: 0, sugar: 0 }
    );
    const servings = recipe.ingredients.length >= 10 || recipe.time >= 35 ? 3 : 2;

    return {
      calories: Math.round(totals.calories / servings),
      protein: Math.round(totals.protein / servings),
      fat: Math.round(totals.fat / servings),
      carbs: Math.round(totals.carbs / servings),
      sugar: Math.round(totals.sugar / servings)
    };
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  function createId(value) {
    return `${value.replace(/\s+/g, "-")}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  function sleep(milliseconds) {
    return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  init();
})();
