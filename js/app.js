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
  const tastePreferences = data.tastePreferences || [];
  const produceGallery = data.produceGallery || [];
  const savedGeminiKey = localStorage.getItem(STORAGE_KEYS.geminiKey) || "";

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
    surpriseButton: document.getElementById("surpriseButton"),
    aiKeyPanel: document.getElementById("aiKeyPanel"),
    aiKeyStatus: document.getElementById("aiKeyStatus"),
    geminiKeyInput: document.getElementById("geminiKeyInput"),
    saveGeminiKeyButton: document.getElementById("saveGeminiKeyButton"),
    clearGeminiKeyButton: document.getElementById("clearGeminiKeyButton"),
    aiReadyBadge: document.getElementById("aiReadyBadge"),
    aiHelperText: document.getElementById("aiHelperText"),
    generateAiRecipeButton: document.getElementById("generateAiRecipeButton"),
    aiSurpriseButton: document.getElementById("aiSurpriseButton"),
    aiRecipeOutput: document.getElementById("aiRecipeOutput")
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
    elements.surpriseButton.addEventListener("click", handleSurprise);
    elements.saveGeminiKeyButton.addEventListener("click", saveGeminiKey);
    elements.clearGeminiKeyButton.addEventListener("click", clearGeminiKey);
    elements.generateAiRecipeButton.addEventListener("click", () => generateAiRecipe("pantry"));
    elements.aiSurpriseButton.addEventListener("click", () => generateAiRecipe("surprise"));
    elements.aiRecipeOutput.addEventListener("click", handleAiRecipeClick);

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

  function renderAiAccess() {
    const hasBrowserKey = Boolean(state.aiKey);
    const usingServerKey = state.aiSource === "server" && state.aiBackendReady;

    elements.aiKeyPanel.classList.toggle("using-env", usingServerKey);
    elements.geminiKeyInput.hidden = usingServerKey;
    elements.saveGeminiKeyButton.hidden = usingServerKey;
    elements.clearGeminiKeyButton.hidden = usingServerKey && !hasBrowserKey;

    if (usingServerKey) {
      elements.aiKeyStatus.textContent = "AI ready from .env";
      elements.geminiKeyInput.value = "";
      return;
    }

    if (hasBrowserKey) {
      elements.aiKeyStatus.textContent = "AI key saved";
      elements.geminiKeyInput.value = "";
      elements.geminiKeyInput.placeholder = "Key saved in this browser";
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
    elements.generateAiRecipeButton.disabled = state.aiBusy || !hasAccess || selectedCount === 0;
    elements.aiSurpriseButton.disabled = state.aiBusy || !hasAccess;

    if (!hasAccess) {
      elements.aiHelperText.textContent = "Add your Gemini key in the header to create fresh recipes from your pantry.";
    } else if (selectedCount) {
      elements.aiHelperText.textContent = "AI will use your selected pantry ingredients, country focus, taste preference, and cooking modes.";
    } else {
      elements.aiHelperText.textContent = "Select ingredients for a pantry recipe, or use AI Surprise for a creative idea.";
    }

    if (state.aiBusy) {
      elements.aiRecipeOutput.innerHTML = `
        <div class="ai-empty">
          <strong>Cooking up a fresh idea...</strong>
          <span>Gemini is building a new recipe from your current choices.</span>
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
    const ingredients = recipe.ingredients.map((ingredient) => `<li>${escapeHtml(formatIngredient(ingredient))}</li>`).join("");
    const missing = recipe.missingIngredients.length
      ? recipe.missingIngredients.map((ingredient) => `<li>${escapeHtml(formatIngredient(ingredient))}</li>`).join("")
      : `<li>Nothing extra needed.</li>`;
    const steps = recipe.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
    const tips = recipe.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("");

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
          <h3>Steps</h3>
          <ol>${steps}</ol>
        </section>
        <section class="detail-section">
          <h3>Chef Notes</h3>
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

  function handleSurprise() {
    if (hasAiAccess()) {
      generateAiRecipe("surprise");
      scrollAiPanelIntoView();
      return;
    }

    openRandomRecipe();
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
  }

  function setAiSourceFromKey() {
    state.aiBackendReady = false;
    state.aiSource = state.aiKey ? "browser" : "none";
    renderAiAccess();
    renderAiPanel();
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
  }

  function clearGeminiKey() {
    state.aiKey = "";
    localStorage.removeItem(STORAGE_KEYS.geminiKey);
    elements.geminiKeyInput.value = "";
    state.aiSource = state.aiBackendReady ? "server" : "none";
    state.aiMessage = "";
    renderAiAccess();
    renderAiPanel();
  }

  async function generateAiRecipe(mode) {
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
    scrollAiPanelIntoView();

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

    return `
You are the AI chef inside a recipe app called Bite Fate.
Create one original, practical recipe that is not copied from a famous recipe word-for-word.
Use the selected pantry ingredients as the main idea. You may add up to 3 missing common ingredients if needed.

Selected pantry ingredients: ${ingredientPool.join(", ")}
Generation style: ${mode === "surprise" ? "creative surprise, still realistic for home cooking" : "best pantry match"}
Country focus: ${countryFocus}
Difficulty preference: ${difficulty}
Cook time preference: ${cookTime}
Taste preference: ${tastePreference && tastePreference.id !== "all" ? tastePreference.label : "any taste"}
Cooking modes: ${activeModeLabels.length ? activeModeLabels.join(", ") : "none selected"}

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
  "steps": ["step 1", "step 2", "step 3"],
  "tips": ["tip 1", "tip 2"]
}

Keep ingredients lowercase. Keep steps beginner-friendly. Do not include unsafe food advice.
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
    const missingIngredients = cleanList(recipe.missingIngredients)
      .filter((ingredient) => !selected.includes(normalizeIngredient(ingredient)))
      .slice(0, 5);
    const steps = cleanList(recipe.steps).slice(0, 8);
    const tips = cleanList(recipe.tips).slice(0, 4);

    return {
      name: String(recipe.name || "AI Pantry Recipe").slice(0, 80),
      country: String(recipe.country || state.countryFilter || "Global").slice(0, 40),
      shortIntro: String(recipe.shortIntro || "A fresh recipe generated from your pantry.").slice(0, 180),
      time: clampNumber(recipe.time, 5, 90, 25),
      difficulty: ["Easy", "Medium", "Hard"].includes(recipe.difficulty) ? recipe.difficulty : "Easy",
      taste: String(recipe.taste || "Savory").slice(0, 30),
      ingredients: ingredients.length ? ingredients : selected,
      missingIngredients,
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

  function copyAiRecipe() {
    const recipe = state.aiRecipe;

    if (!recipe) {
      return;
    }

    const text = [
      recipe.name,
      `${recipe.time} min | ${recipe.difficulty} | ${recipe.taste}`,
      "",
      "Ingredients:",
      ...recipe.ingredients.map((ingredient) => `- ${formatIngredient(ingredient)}`),
      "",
      "Steps:",
      ...recipe.steps.map((step, index) => `${index + 1}. ${step}`)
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
