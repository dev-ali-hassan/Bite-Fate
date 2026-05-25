(function () {
  const STORAGE_KEYS = {
    ingredients: "biteFate.selectedIngredients",
    favorites: "biteFate.favoriteIds",
    shopping: "biteFate.shoppingList",
    country: "biteFate.countryFilter",
    taste: "biteFate.tasteFilter"
  };

  const data = window.BITE_FATE_DATA || {};
  const ingredientCatalog = data.ingredientCatalog || {};
  const recipes = data.recipes || [];
  const aliases = data.aliases || {};
  const countries = data.countries || [];
  const modes = data.cookingModes || [];
  const tastePreferences = data.tastePreferences || [];
  const produceGallery = data.produceGallery || [];

  const elements = {
    ingredientGroups: document.getElementById("ingredientGroups"),
    selectedIngredientsList: document.getElementById("selectedIngredientsList"),
    selectedCount: document.getElementById("selectedCount"),
    ingredientSearch: document.getElementById("ingredientSearch"),
    customIngredientForm: document.getElementById("customIngredientForm"),
    customIngredientInput: document.getElementById("customIngredientInput"),
    customIngredientButton: document.getElementById("customIngredientButton"),
    producePickerButton: document.getElementById("producePickerButton"),
    producePickerPanel: document.getElementById("producePickerPanel"),
    pantryStarterButton: document.getElementById("pantryStarterButton"),
    studentStarterButton: document.getElementById("studentStarterButton"),
    removeCustomButton: document.getElementById("removeCustomButton"),
    clearIngredientsButton: document.getElementById("clearIngredientsButton"),
    modeFilters: document.getElementById("modeFilters"),
    tasteFilters: document.getElementById("tasteFilters"),
    countryFilter: document.getElementById("countryFilter"),
    difficultyFilter: document.getElementById("difficultyFilter"),
    timeFilter: document.getElementById("timeFilter"),
    recipeSearch: document.getElementById("recipeSearch"),
    recipeResults: document.getElementById("recipeResults"),
    recipeCount: document.getElementById("recipeCount"),
    canMakeCount: document.getElementById("canMakeCount"),
    almostCount: document.getElementById("almostCount"),
    needMoreCount: document.getElementById("needMoreCount"),
    recipeDetailPanel: document.getElementById("recipeDetailPanel"),
    shoppingList: document.getElementById("shoppingList"),
    manualShoppingForm: document.getElementById("manualShoppingForm"),
    manualShoppingInput: document.getElementById("manualShoppingInput"),
    manualShoppingButton: document.getElementById("manualShoppingButton"),
    clearShoppingButton: document.getElementById("clearShoppingButton"),
    favoritesList: document.getElementById("favoritesList"),
    favoriteCount: document.getElementById("favoriteCount"),
    surpriseButton: document.getElementById("surpriseButton")
  };

  const allKnownIngredients = new Set(
    Object.values(ingredientCatalog)
      .flat()
      .concat(recipes.flatMap((recipe) => recipe.ingredients))
      .map(normalizeIngredient)
  );

  const state = {
    selectedIngredients: new Set(loadArray(STORAGE_KEYS.ingredients)),
    favoriteIds: new Set(loadArray(STORAGE_KEYS.favorites)),
    shoppingList: loadArray(STORAGE_KEYS.shopping),
    activeModes: new Set(),
    activeRecipeId: null,
    producePickerOpen: false,
    ingredientQuery: "",
    recipeQuery: "",
    countryFilter: localStorage.getItem(STORAGE_KEYS.country) || "all",
    activeTaste: getSavedTastePreference(),
    difficultyFilter: "all",
    timeFilter: "all",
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
    renderAll();
    bindEvents();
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

    elements.recipeSearch.addEventListener("input", (event) => {
      state.recipeQuery = event.target.value.trim().toLowerCase();
      renderResultsAndDetail();
    });

    elements.pantryStarterButton.addEventListener("click", () => addStarterKit("basics"));
    elements.studentStarterButton.addEventListener("click", () => addStarterKit("student"));
    elements.removeCustomButton.addEventListener("click", removeCustomIngredients);
    elements.clearIngredientsButton.addEventListener("click", clearSelectedIngredients);
    elements.clearShoppingButton.addEventListener("click", clearShoppingList);
    elements.surpriseButton.addEventListener("click", openRandomRecipe);
  }

  function renderAll() {
    renderSelectedIngredients();
    renderResultsAndDetail();
    renderShoppingList();
    renderFavorites();
    syncModeButtons();
    syncTasteButtons();
  }

  function renderResultsAndDetail() {
    const recipesWithMatches = getFilteredRecipes();
    renderResults(recipesWithMatches);
    renderStats(recipesWithMatches);
    renderRecipeDetail();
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
    elements.modeFilters.innerHTML = modes
      .map(
        (mode) => `
          <button class="mode-button ${state.activeModes.has(mode.id) ? "active" : ""}" type="button" data-mode="${escapeHtml(mode.id)}" aria-pressed="${state.activeModes.has(mode.id)}">
            <span>${escapeHtml(mode.label)}</span>
            <small>${escapeHtml(mode.description)}</small>
          </button>
        `
      )
      .join("");
  }

  function renderTasteFilters() {
    elements.tasteFilters.innerHTML = tastePreferences
      .map(
        (preference) => `
          <button class="taste-button ${state.activeTaste === preference.id ? "active" : ""}" type="button" data-taste="${escapeHtml(preference.id)}" aria-pressed="${state.activeTaste === preference.id}">
            <span>${escapeHtml(preference.label)}</span>
            <small>${escapeHtml(preference.description)}</small>
          </button>
        `
      )
      .join("");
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
    const groups = Object.entries(ingredientCatalog)
      .map(([category, ingredients]) => {
        const visibleIngredients = ingredients.filter((ingredient) => ingredient.includes(query));

        if (!visibleIngredients.length) {
          return "";
        }

        return `
          <section class="ingredient-category">
            <h2>${escapeHtml(category)}</h2>
            <div class="chip-grid">
              ${visibleIngredients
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
      })
      .join("");

    elements.ingredientGroups.innerHTML = groups || `
      <div class="empty-card small">
        <h2>No ingredient found</h2>
        <p>Add it as a custom ingredient above.</p>
      </div>
    `;
  }

  function renderSelectedIngredients() {
    const selected = Array.from(state.selectedIngredients).sort();
    elements.selectedCount.textContent = `${selected.length} selected`;

    if (!selected.length) {
      elements.selectedIngredientsList.innerHTML = `<p class="muted">No ingredients selected.</p>`;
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
  }

  function renderResults(recipeMatches) {
    elements.recipeCount.textContent = `${recipeMatches.length} recipes`;

    if (!recipeMatches.length) {
      elements.recipeResults.innerHTML = `
        <div class="empty-card">
          <p class="eyebrow">No matches</p>
          <h2>No recipes found</h2>
          <p>Try fewer filters or add a different ingredient.</p>
        </div>
      `;
      return;
    }

    const groups = [
      { key: "canMake", title: "Can Make", items: recipeMatches.filter((recipe) => recipe.status === "canMake") },
      { key: "almost", title: "Almost There", items: recipeMatches.filter((recipe) => recipe.status === "almost") },
      { key: "needMore", title: "Need More Items", items: recipeMatches.filter((recipe) => recipe.status === "needMore") }
    ];

    const hasSelectedIngredients = state.selectedIngredients.size > 0;
    const intro = hasSelectedIngredients
      ? ""
      : `
        <div class="empty-card starter">
          <p class="eyebrow">Browse</p>
          <h2>Choose ingredients to unlock better matches.</h2>
          <p>Recipes are still available below, sorted by time and difficulty.</p>
        </div>
      `;

    elements.recipeResults.innerHTML =
      intro +
      groups
        .filter((group) => group.items.length)
        .map(
          (group) => `
            <section class="result-group" data-group="${group.key}">
              <div class="section-title-row">
                <h2>${group.title}</h2>
                <span>${group.items.length}</span>
              </div>
              <div class="recipe-grid">
                ${group.items.map(renderRecipeCard).join("")}
              </div>
            </section>
          `
        )
        .join("");
  }

  function renderRecipeCard(recipe) {
    const favorite = state.favoriteIds.has(recipe.id);
    const missingLabel = recipe.missingIngredients.length
      ? recipe.missingIngredients.slice(0, 4).map(formatIngredient).join(", ")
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

  function renderStats(recipeMatches) {
    elements.canMakeCount.textContent = recipeMatches.filter((recipe) => recipe.status === "canMake").length;
    elements.almostCount.textContent = recipeMatches.filter((recipe) => recipe.status === "almost").length;
    elements.needMoreCount.textContent = recipeMatches.filter((recipe) => recipe.status === "needMore").length;
  }

  function renderRecipeDetail() {
    const recipe = getEnrichedRecipes().find((item) => item.id === state.activeRecipeId);

    if (!recipe) {
      elements.recipeDetailPanel.innerHTML = `
        <div class="empty-card compact-empty">
          <p class="eyebrow">Cook</p>
          <h2>No recipe selected</h2>
          <p>Open a recipe card to see ingredients, missing items, steps, and timer.</p>
        </div>
      `;
      return;
    }

    const favorite = state.favoriteIds.has(recipe.id);
    const ingredients = recipe.ingredients
      .map((ingredient) => {
        const isMissing = recipe.missingIngredients.includes(ingredient);
        return `
          <li class="${isMissing ? "is-missing" : "is-owned"}">
            <span>${escapeHtml(formatIngredient(ingredient))}</span>
            <small>${isMissing ? "Missing" : "Have"}</small>
          </li>
        `;
      })
      .join("");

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
        <h3>Ingredients</h3>
        <ul class="ingredient-detail-list">${ingredients}</ul>
      </section>

      <section class="detail-section">
        <h3>Steps</h3>
        <ol class="step-list">
          ${recipe.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
        </ol>
      </section>
    `;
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
        status
      };
    });
  }

  function getFilteredRecipes() {
    const query = state.recipeQuery;

    return getEnrichedRecipes()
      .filter((recipe) => state.countryFilter === "all" || recipe.country === state.countryFilter)
      .filter((recipe) => state.difficultyFilter === "all" || recipe.difficulty === state.difficultyFilter)
      .filter((recipe) => state.timeFilter === "all" || recipe.time <= Number(state.timeFilter))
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

        const tasteLabels = getRecipeTastePreferences(recipe).map((preference) => preference.label);
        const searchable = [
          recipe.name,
          recipe.country,
          recipe.difficulty,
          ...recipe.tags,
          ...tasteLabels,
          ...recipe.ingredients
        ].join(" ").toLowerCase();

        return searchable.includes(query);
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

  function handleRecipeResultClick(event) {
    const actionButton = event.target.closest("[data-action]");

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

  function addManualShoppingItem() {
    const item = normalizeIngredient(elements.manualShoppingInput.value);

    if (!item) {
      return;
    }

    addShoppingItem(item);
    elements.manualShoppingInput.value = "";
  }

  function addStarterKit(type) {
    const starter = (data.starterKits && data.starterKits[type]) || [];
    starter.forEach((ingredient) => state.selectedIngredients.add(normalizeIngredient(ingredient)));
    saveSelectedIngredients();
    renderIngredientGroups();
    renderProducePicker();
    renderSelectedIngredients();
    renderResultsAndDetail();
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

  function openRandomRecipe() {
    const visibleRecipes = getFilteredRecipes();
    const pool = visibleRecipes.length ? visibleRecipes : getEnrichedRecipes();
    const randomRecipe = pool[Math.floor(Math.random() * pool.length)];

    if (randomRecipe) {
      openRecipe(randomRecipe.id);
    }
  }

  function toggleIngredient(ingredient) {
    const normalized = normalizeIngredient(ingredient);

    if (state.selectedIngredients.has(normalized)) {
      state.selectedIngredients.delete(normalized);
    } else {
      state.selectedIngredients.add(normalized);
    }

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
    localStorage.setItem(STORAGE_KEYS.ingredients, JSON.stringify(Array.from(state.selectedIngredients)));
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

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  function createId(value) {
    return `${value.replace(/\s+/g, "-")}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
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
