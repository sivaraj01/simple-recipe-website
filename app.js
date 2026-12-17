```javascript
"use strict";

const recipes = [
  {
    id: "lemon-ricotta-pancakes",
    title: "Lemon ricotta pancakes",
    category: "Breakfast",
    tags: ["Vegetarian"],
    time: 25,
    difficulty: "Easy",
    description: "Fluffy, bright pancakes with creamy ricotta and a little citrus sunshine.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A stack of golden pancakes with fresh berries",
    ingredients: [
      "1 cup all-purpose flour",
      "2 tablespoons sugar",
      "1 teaspoon baking powder",
      "¾ cup ricotta",
      "2 large eggs",
      "½ cup milk",
      "Zest of 1 lemon",
      "Butter and maple syrup, for serving"
    ],
    instructions: [
      "Whisk the flour, sugar, baking powder, and a pinch of salt in a large bowl.",
      "In another bowl, whisk together the ricotta, eggs, milk, and lemon zest until smooth.",
      "Fold the wet ingredients into the dry ingredients just until combined. A few small lumps are fine.",
      "Warm a lightly buttered skillet over medium heat. Add ¼-cup portions of batter and cook until bubbles form, about 2 minutes. Flip and cook for another minute.",
      "Serve warm with butter, maple syrup, and extra lemon zest."
    ]
  },
  {
    id: "avocado-chickpea-toast",
    title: "Avocado chickpea toast",
    category: "Breakfast",
    tags: ["Vegetarian"],
    time: 15,
    difficulty: "Easy",
    description: "Crunchy sourdough topped with lemony smashed chickpeas and ripe avocado.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Sourdough toast topped with avocado and fresh greens",
    ingredients: [
      "1 can chickpeas, drained and rinsed",
      "1 ripe avocado",
      "1 tablespoon olive oil",
      "Juice of ½ lemon",
      "¼ teaspoon ground cumin",
      "2 thick slices sourdough bread",
      "2 tablespoons chopped parsley",
      "Chili flakes, salt, and black pepper"
    ],
    instructions: [
      "Add the chickpeas to a bowl and gently mash about half of them with a fork.",
      "Stir in the olive oil, lemon juice, cumin, parsley, salt, and pepper.",
      "Toast the sourdough until golden. Mash the avocado onto each slice and season lightly.",
      "Spoon the chickpea mixture over the avocado. Finish with chili flakes and a little extra olive oil."
    ]
  },
  {
    id: "roasted-tomato-pasta",
    title: "Roasted tomato pasta",
    category: "Dinner",
    tags: ["Vegetarian"],
    time: 35,
    difficulty: "Easy",
    description: "Sweet blistered tomatoes, garlic, and basil make a simple weeknight sauce.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A bowl of pasta with tomato sauce and fresh herbs",
    ingredients: [
      "400 g cherry tomatoes",
      "4 cloves garlic, lightly crushed",
      "3 tablespoons olive oil",
      "300 g pasta, such as rigatoni",
      "½ teaspoon dried oregano",
      "½ cup finely grated Parmesan",
      "A small handful of fresh basil",
      "Salt and black pepper"
    ],
    instructions: [
      "Heat the oven to 220°C / 425°F. Toss the tomatoes and garlic with olive oil, oregano, salt, and pepper in a baking dish.",
      "Roast for 20–25 minutes, until the tomatoes are soft and beginning to caramelize.",
      "Meanwhile, cook the pasta in well-salted water until al dente. Reserve ½ cup of pasta water, then drain.",
      "Gently crush the roasted tomatoes with a fork. Toss with the pasta, Parmesan, and a splash of pasta water until glossy.",
      "Tear over the basil and serve with extra Parmesan."
    ]
  },
  {
    id: "miso-salmon-bowls",
    title: "Ginger miso salmon bowls",
    category: "Dinner",
    tags: [],
    time: 30,
    difficulty: "Easy",
    description: "Glazed salmon, crisp cucumber, and rice come together in one feel-good bowl.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2e9f1?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A colorful grain bowl with vegetables and a protein topping",
    ingredients: [
      "2 salmon fillets, about 150 g each",
      "2 tablespoons white miso",
      "1 tablespoon honey",
      "1 teaspoon grated fresh ginger",
      "1 cup uncooked jasmine rice",
      "½ cucumber, thinly sliced",
      "1 carrot, ribboned",
      "1 teaspoon sesame seeds"
    ],
    instructions: [
      "Heat the oven to 220°C / 425°F. Stir the miso, honey, and ginger together in a small bowl.",
      "Place the salmon on a lined baking tray and spread the miso mixture over the top.",
      "Bake for 10–13 minutes, until the salmon flakes easily and is cooked to your liking.",
      "Cook the rice according to the package directions. Divide between bowls and add the cucumber and carrot.",
      "Top with salmon and sesame seeds. Serve with any extra glaze from the tray."
    ]
  },
  {
    id: "crispy-tofu-grain-bowls",
    title: "Crispy tofu grain bowls",
    category: "Lunch",
    tags: ["Vegetarian"],
    time: 35,
    difficulty: "Easy",
    description: "Golden tofu, hearty grains, and greens with a bright sesame-lime dressing.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A fresh bowl filled with grains, greens, and colorful vegetables",
    ingredients: [
      "400 g firm tofu, pressed and cubed",
      "1 tablespoon cornstarch",
      "1 tablespoon soy sauce",
      "1 cup cooked quinoa or brown rice",
      "2 cups baby spinach",
      "1 cup shredded red cabbage",
      "2 tablespoons tahini",
      "Juice of 1 lime"
    ],
    instructions: [
      "Pat the tofu dry. Toss with soy sauce, then coat evenly with cornstarch.",
      "Pan-fry the tofu in a little oil over medium-high heat, turning occasionally, until crisp and golden, about 8–10 minutes.",
      "Whisk the tahini, lime juice, and 1–2 tablespoons warm water until smooth. Add a pinch of salt.",
      "Divide the cooked grains, spinach, and cabbage between bowls.",
      "Add the crispy tofu and drizzle generously with the lime-tahini dressing."
    ]
  },
  {
    id: "weeknight-shakshuka",
    title: "Weeknight shakshuka",
    category: "Lunch",
    tags: ["Vegetarian"],
    time: 30,
    difficulty: "Easy",
    description: "Eggs gently cooked in a warmly spiced tomato and pepper sauce.",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Shakshuka with eggs cooked in a rich tomato sauce",
    ingredients: [
      "1 tablespoon olive oil",
      "1 small red onion, sliced",
      "1 red bell pepper, sliced",
      "2 cloves garlic, minced",
      "1 teaspoon ground cumin",
      "1 can chopped tomatoes",
      "4 large eggs",
      "Fresh parsley and crusty bread, to serve"
    ],
    instructions: [
      "Warm the olive oil in a deep skillet over medium heat. Add the onion and pepper and cook until softened, about 6 minutes.",
      "Stir in the garlic and cumin and cook for 30 seconds, until fragrant.",
      "Add the tomatoes and a generous pinch of salt and pepper. Simmer for 10 minutes, stirring occasionally.",
      "Make four little wells in the sauce and crack an egg into each. Cover and cook for 5–8 minutes, until the whites are set.",
      "Scatter with parsley and serve straight from the pan with crusty bread."
    ]
  },
  {
    id: "coconut-lentil-curry",
    title: "Cozy coconut lentil curry",
    category: "Dinner",
    tags: ["Vegetarian"],
    time: 40,
    difficulty: "Easy",
    description: "A comforting one-pot curry with tender lentils, coconut milk, and warming spices.",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A warm bowl of lentil curry with herbs",
    ingredients: [
      "1 tablespoon coconut oil",
      "1 yellow onion, diced",
      "2 cloves garlic, minced",
      "1 tablespoon curry powder",
      "1 cup red lentils, rinsed",
      "1 can coconut milk",
      "2 cups vegetable stock",
      "2 cups baby spinach",
      "Lime wedges and cooked rice, to serve"
    ],
    instructions: [
      "Heat the coconut oil in a saucepan over medium heat. Add the onion and cook until soft, about 5 minutes.",
      "Stir in the garlic and curry powder and cook for 30 seconds.",
      "Add the lentils, coconut milk, and vegetable stock. Bring to a gentle boil.",
      "Reduce the heat and simmer uncovered for 20–25 minutes, stirring now and then, until the lentils are tender.",
      "Fold in the spinach until wilted. Taste and season, then serve with rice and lime."
    ]
  },
  {
    id: "berry-yogurt-parfaits",
    title: "Berry yogurt parfaits",
    category: "Dessert",
    tags: ["Vegetarian"],
    time: 10,
    difficulty: "Easy",
    description: "A no-fuss layered treat with creamy yogurt, juicy berries, and crunchy granola.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Yogurt topped with berries and crunchy granola",
    ingredients: [
      "2 cups thick Greek yogurt",
      "1 tablespoon honey, plus extra to serve",
      "1 cup strawberries, sliced",
      "½ cup blueberries",
      "½ cup raspberries",
      "½ teaspoon vanilla extract",
      "¾ cup granola",
      "A few fresh mint leaves, optional"
    ],
    instructions: [
      "Stir the yogurt, honey, and vanilla together in a small bowl.",
      "Spoon a layer of yogurt into the bottom of two glasses or jars.",
      "Add a layer of berries, then a layer of granola. Repeat the layers once more.",
      "Finish with a drizzle of honey and a few mint leaves. Serve right away so the granola stays crisp."
    ]
  }
];

const grid = document.querySelector("#recipe-grid");
const searchInput = document.querySelector("#search-input");
const categoryButtons = [...document.querySelectorAll(".category-chip")];
const favoritesToggle = document.querySelector("#favorites-toggle");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const clearFiltersButton = document.querySelector("#clear-filters");
const emptyResetButton = document.querySelector("#empty-reset");
const recipeDialog = document.querySelector("#recipe-dialog");
const dialogCloseButton = document.querySelector("#dialog-close");
const toast = document.querySelector("#toast");

const FAVORITES_KEY = "saffron-and-sage-favorites";
let selectedCategory = "All";
let favoritesOnly = false;
let lastDialogTrigger = null;
let toastTimer = null;
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return new Set(Array.isArray(stored) ? stored.filter((id) => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
  } catch {
    showToast("Favorites could not be saved in this browser.");
  }
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function makeRecipeCard(recipe) {
  const article = createElement("article", "recipe-card");
  const imageWrap = createElement("div", "card-image-wrap");

  const image = createElement("img", "card-image");
  image.src = recipe.image;
  image.alt = recipe.imageAlt;
  image.loading = "lazy";
  image.decoding = "async";
  imageWrap.append(image);

  const category = createElement("span", "card-category", recipe.category);
  imageWrap.append(category);

  const favoriteButton = createElement("button", "favorite-button");
  const isFavorite = favorites.has(recipe.id);
  favoriteButton.type = "button";
  favoriteButton.textContent = isFavorite ? "♥" : "♡";
  favoriteButton.setAttribute("aria-pressed", String(isFavorite));
  favoriteButton.setAttribute(
    "aria-label",
    isFavorite ? `Remove ${recipe.title} from favorites` : `Add ${recipe.title} to favorites`
  );
  favoriteButton.title = favoriteButton.getAttribute("aria-label");
  favoriteButton.addEventListener("click", () => toggleFavorite(recipe.id));
  imageWrap.append(favoriteButton);

  const body = createElement("div", "card-body");
  const meta = createElement("div", "card-meta");
  meta.append(
    createElement("span", "", `${recipe.time} min`),
    createElement("span", "meta-dot", "•"),
    createElement("span", "", recipe.difficulty)
  );

  const title = createElement("button", "card-title", recipe.title);
  title.type = "button";
  title.addEventListener("click", () => openRecipe(recipe.id, title));

  const description = createElement("p", "card-description", recipe.description);
  body.append(meta, title, description);
  article.append(imageWrap, body);
  return article;
}

function getVisibleRecipes() {
  const query = searchInput.value.trim().toLocaleLowerCase();

  return recipes.filter((recipe) => {
    const matchesCategory =
      selectedCategory === "All" ||
      recipe.category === selectedCategory ||
      recipe.tags.includes(selectedCategory);

    const matchesFavorites = !favoritesOnly || favorites.has(recipe.id);
    const searchableText = [
      recipe.title,
      recipe.category,
      recipe.description,
      ...recipe.tags,
      ...recipe.ingredients
    ].join(" ").toLocaleLowerCase();
    const matchesSearch = !query || searchableText.includes(query);

    return matchesCategory && matchesFavorites && matchesSearch;
  });
}

function renderRecipes() {
  const visibleRecipes = getVisibleRecipes();
  grid.replaceChildren(...visibleRecipes.map(makeRecipeCard));

  const resultLabel = visibleRecipes.length === 1 ? "recipe" : "recipes";
  resultsCount.textContent = `Showing ${visibleRecipes.length} ${resultLabel}`;

  const hasResults = visibleRecipes.length > 0;
  grid.hidden = !hasResults;
  emptyState.hidden = hasResults;
  clearFiltersButton.hidden =
    selectedCategory === "All" && !favoritesOnly && searchInput.value.trim() === "";
}

function setCategory(category) {
  selectedCategory = category;
  categoryButtons.forEach((button) => {
    const isActive = button.dataset.category === category;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderRecipes();
}

function toggleFavorite(recipeId) {
  const recipe = recipes.find((item) => item.id === recipeId);
  if (!recipe) return;

  if (favorites.has(recipeId)) {
    favorites.delete(recipeId);
    showToast(`Removed “${recipe.title}” from your favorites.`);
  } else {
    favorites.add(recipeId);
    showToast(`Added “${recipe.title}” to your favorites.`);
  }

  saveFavorites();
  renderRecipes();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function openRecipe(recipeId, trigger) {
  const recipe = recipes.find((item) => item.id === recipeId);
  if (!recipe) return;

  lastDialogTrigger = trigger || document.activeElement;

  document.querySelector("#dialog-image").src = recipe.image;
  document.querySelector("#dialog-image").alt = recipe.imageAlt;
  document.querySelector("#dialog-category").textContent =
    recipe.tags.length ? `${recipe.category} · ${recipe.tags.join(" · ")}` : recipe.category;
  document.querySelector("#dialog-title").textContent = recipe.title;
  document.querySelector("#dialog-description").textContent = recipe.description;
  document.querySelector("#dialog-time").textContent = `${recipe.time} min`;
  document.querySelector("#dialog-difficulty").textContent = recipe.difficulty;

  const ingredientList = document.querySelector("#dialog-ingredients");
  ingredientList.replaceChildren(
    ...recipe.ingredients.map((ingredient) => createElement("li", "", ingredient))
  );

  const instructionList = document.querySelector("#dialog-instructions");
  instructionList.replaceChildren(
    ...recipe.instructions.map((instruction) => createElement("li", "", instruction))
  );

  recipeDialog.showModal();
  dialogCloseButton.focus();
}

function clearAllFilters() {
  searchInput.value = "";
  favoritesOnly = false;
  favoritesToggle.setAttribute("aria-pressed", "false");
  setCategory("All");
  searchInput.focus();
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.category));
});

searchInput.addEventListener("input", renderRecipes);

favoritesToggle.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  favoritesToggle.setAttribute("aria-pressed", String(favoritesOnly));
  renderRecipes();

  if (favoritesOnly && favorites.size === 0) {
    showToast("Save a recipe with the heart button and it will appear here.");
  }
});

clearFiltersButton.addEventListener("click", clearAllFilters);
emptyResetButton.addEventListener("click", clearAllFilters);

dialogCloseButton.addEventListener("click", () => recipeDialog.close());

recipeDialog.addEventListener("click", (event) => {
  if (event.target === recipeDialog) {
    recipeDialog.close();
  }
});

recipeDialog.addEventListener("close", () => {
  if (lastDialogTrigger && typeof lastDialogTrigger.focus === "function") {
    lastDialogTrigger.focus();
  }
});

document.addEventListener("keydown", (event) => {
  const isSearchShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
  if (isSearchShortcut) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

renderRecipes();
```

=== FILE: README.md ===