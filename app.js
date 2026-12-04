const recipes = [
  {
    name: "Berry, oat & yogurt bowl",
    type: "breakfast",
    description: "Cool, creamy, and ready in a few minutes.",
    ingredients: ["Greek yogurt", "berries", "oats", "walnuts"],
  },
  {
    name: "Spinach & feta egg scramble",
    type: "breakfast",
    description: "Soft eggs with greens, herbs, and a little salty feta.",
    ingredients: ["eggs", "spinach", "feta", "tomatoes"],
  },
  {
    name: "Tomato hummus toast",
    type: "breakfast",
    description: "Whole-grain toast with hummus and crisp vegetables.",
    ingredients: ["whole-grain bread", "hummus", "tomatoes", "cucumber"],
  },
  {
    name: "Overnight oats with berries",
    type: "breakfast",
    description: "A make-ahead bowl with fruit and chia seeds.",
    ingredients: ["oats", "Greek yogurt", "berries", "chia seeds"],
  },
  {
    name: "Banana tahini toast",
    type: "breakfast",
    description: "Warm toast with banana, tahini, and crunchy walnuts.",
    ingredients: ["whole-grain bread", "banana", "tahini", "walnuts"],
  },
  {
    name: "Chickpea & cucumber salad",
    type: "lunch",
    description: "A bright bowl with lemon, parsley, and olive oil.",
    ingredients: ["chickpeas", "cucumber", "tomatoes", "parsley"],
  },
  {
    name: "Lentil tomato soup",
    type: "lunch",
    description: "A hearty soup with carrots and warming spices.",
    ingredients: ["lentils", "tomatoes", "carrots", "onion"],
  },
  {
    name: "Tuna & white bean bowl",
    type: "lunch",
    description: "White beans, tuna, greens, and a lemony dressing.",
    ingredients: ["tuna", "white beans", "spinach", "lemon"],
  },
  {
    name: "Quinoa & roasted vegetable bowl",
    type: "lunch",
    description: "A colorful grain bowl finished with hummus.",
    ingredients: ["quinoa", "zucchini", "bell pepper", "hummus"],
  },
  {
    name: "Hummus & greens wrap",
    type: "lunch",
    description: "A fresh whole-grain wrap with crunchy vegetables.",
    ingredients: ["whole-grain wrap", "hummus", "spinach", "cucumber"],
  },
  {
    name: "Lemon salmon & quinoa",
    type: "dinner",
    description: "Flaky salmon with herbs and a simple grain side.",
    ingredients: ["salmon", "lemon", "quinoa", "spinach"],
  },
  {
    name: "Chickpea spinach stew",
    type: "dinner",
    description: "A one-pan tomato stew with chickpeas and greens.",
    ingredients: ["chickpeas", "spinach", "tomatoes", "onion"],
  },
  {
    name: "Herby chicken & bulgur bowl",
    type: "dinner",
    description: "Tender chicken with grains, cucumber, and parsley.",
    ingredients: ["chicken", "bulgur", "cucumber", "parsley"],
  },
  {
    name: "Lentil stuffed peppers",
    type: "dinner",
    description: "Sweet peppers filled with lentils, tomato, and herbs.",
    ingredients: ["bell pepper", "lentils", "tomatoes", "feta"],
  },
  {
    name: "Mediterranean tomato pasta",
    type: "dinner",
    description: "Whole-wheat pasta with tomatoes, zucchini, and basil.",
    ingredients: ["whole-wheat pasta", "tomatoes", "zucchini", "basil"],
  },
];

const ingredientAliases = {
  "Greek yogurt": ["greek yogurt", "yogurt", "yoghurt"],
  berries: ["berries", "berry", "strawberries", "blueberries", "raspberries"],
  oats: ["oats", "oat", "oatmeal"],
  walnuts: ["walnuts", "walnut"],
  eggs: ["eggs", "egg"],
  spinach: ["spinach"],
  feta: ["feta"],
  tomatoes: ["tomatoes", "tomato", "cherry tomatoes"],
  "whole-grain bread": ["whole-grain bread", "whole grain bread", "bread", "toast"],
  hummus: ["hummus"],
  cucumber: ["cucumber", "cucumbers"],
  "chia seeds": ["chia seeds", "chia"],
  banana: ["banana", "bananas"],
  tahini: ["tahini"],
  chickpeas: ["chickpeas", "chickpea", "garbanzo beans", "garbanzo"],
  parsley: ["parsley"],
  lentils: ["lentils", "lentil"],
  carrots: ["carrots", "carrot"],
  onion: ["onion", "onions", "red onion", "yellow onion"],
  tuna: ["tuna"],
  "white beans": ["white beans", "cannellini beans", "great northern beans"],
  lemon: ["lemon", "lemons"],
  quinoa: ["quinoa"],
  zucchini: ["zucchini", "courgette"],
  "bell pepper": ["bell pepper", "bell peppers", "red pepper", "yellow pepper"],
  "whole-grain wrap": ["whole-grain wrap", "whole grain wrap", "wrap", "tortilla"],
  salmon: ["salmon"],
  chicken: ["chicken"],
  bulgur: ["bulgur"],
  "whole-wheat pasta": ["whole-wheat pasta", "whole wheat pasta", "pasta"],
  basil: ["basil"],
};

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const meals = [
  { key: "breakfast", label: "BREAKFAST", time: "7:00–9:00 AM" },
  { key: "lunch", label: "LUNCH", time: "12:30–2:30 PM" },
  { key: "dinner", label: "DINNER", time: "6:30–8:30 PM" },
];

const groceryInput = document.querySelector("#groceries");
const generateButton = document.querySelector("#generate-button");
const rerollButton = document.querySelector("#reroll-button");
const confirmButton = document.querySelector("#confirm-button");
const formMessage = document.querySelector("#form-message");
const confirmationMessage = document.querySelector("#confirmation-message");
const emptyState = document.querySelector("#empty-state");
const planContent = document.querySelector("#plan-content");
const planSummary = document.querySelector("#plan-summary");
const daysGrid = document.querySelector("#days-grid");
const planBadge = document.querySelector("#plan-badge");
const shoppingItems = document.querySelector("#shopping-items");
const shoppingEmpty = document.querySelector("#shopping-empty");
const copyShoppingListButton = document.querySelector("#copy-shopping-list");
const shoppingMessage = document.querySelector("#shopping-message");

let currentPlan = null;
let planConfirmed = false;
let draggedMeal = null;
let checkedShoppingItems = new Set();

function normalize(text) {
  return text
    .toLocaleLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readGroceries() {
  return groceryInput.value
    .split(/[\n,;]+/)
    .map(normalize)
    .filter(Boolean);
}

function ingredientIsAvailable(ingredient, groceries) {
  const aliases = ingredientAliases[ingredient] ?? [ingredient];
  return groceries.some((grocery) =>
    aliases.some((alias) => {
      const escaped = normalize(alias).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(grocery);
    }),
  );
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function matchingRecipes(type, groceries) {
  return recipes
    .filter((recipe) => recipe.type === type)
    .map((recipe) => ({
      ...recipe,
      available: recipe.ingredients.filter((ingredient) => ingredientIsAvailable(ingredient, groceries)),
    }))
    .filter((recipe) => recipe.available.length > 0);
}

function makePlan(groceries) {
  const pools = Object.fromEntries(meals.map(({ key }) => [key, matchingRecipes(key, groceries)]));
  const missingMealTypes = meals
    .filter(({ key }) => pools[key].length === 0)
    .map(({ label }) => label.toLocaleLowerCase());

  if (missingMealTypes.length) {
    return { error: `Your groceries didn’t match any ${missingMealTypes.join(" or ")} ideas yet. Add a few more ingredients and try again.` };
  }

  const seedOptions = [];
  pools.breakfast.forEach((breakfast) => {
    pools.lunch.forEach((lunch) => {
      pools.dinner.forEach((dinner) => {
        const ingredients = new Set([
          ...breakfast.available,
          ...lunch.available,
          ...dinner.available,
        ]);

        if (ingredients.size >= 3 && ingredients.size <= 5) {
          seedOptions.push({ breakfast, lunch, dinner, ingredients });
        }
      });
    });
  });

  if (seedOptions.length === 0) {
    return {
      error: "Your groceries match all three meal types, but not within a 3–5 ingredient focus. Adjust your list so a smaller group can work across breakfast, lunch, and dinner.",
    };
  }

  const seed = shuffle(seedOptions)[0];
  const focusIngredients = seed.ingredients;
  const seedRecipes = {
    breakfast: seed.breakfast,
    lunch: seed.lunch,
    dinner: seed.dinner,
  };
  const compatiblePools = Object.fromEntries(
    meals.map(({ key }) => [
      key,
      shuffle(pools[key].filter((recipe) => recipe.available.every((ingredient) => focusIngredients.has(ingredient)))),
    ]),
  );

  const plan = weekdays.map((day, dayIndex) => {
    const dayMeals = Object.fromEntries(
      meals.map(({ key }) => {
        const pool = compatiblePools[key];
        const recipe = dayIndex === 0 ? seedRecipes[key] : pool[(dayIndex - 1) % pool.length];
        return [key, recipe];
      }),
    );
    return { day, meals: dayMeals };
  });

  return { plan };
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[character];
  });
}

function mealMarkup(meal, dayIndex) {
  const mealDetails = meals.find(({ key }) => key === meal.type);
  const mealLabel = mealDetails?.label ?? "MEAL";
  const mealTime = mealDetails?.time ?? "";
  const used = meal.available.join(", ");
  const missing = meal.ingredients.filter((ingredient) => !meal.available.includes(ingredient));
  const missingMarkup = missing.length
    ? `<p class="ingredient-detail"><span>Also needs</span> ${missing.map(escapeHtml).join(", ")}</p>`
    : `<p class="ingredient-detail ingredient-complete">Everything listed is in your groceries.</p>`;

  return `
    <article
      class="meal-card"
      data-day-index="${dayIndex}"
      data-meal-type="${meal.type}"
      tabindex="0"
      draggable="true"
      aria-describedby="meal-movement-instructions"
    >
      <p class="meal-type">${escapeHtml(mealLabel)} <span class="meal-time">${escapeHtml(mealTime)}</span></p>
      <h4>${escapeHtml(meal.name)}</h4>
      <p class="meal-description">${escapeHtml(meal.description)}</p>
      <p class="ingredient-detail"><span>From your list</span> ${used.split(", ").map(escapeHtml).join(", ")}</p>
      ${missingMarkup}
    </article>
  `;
}

function renderPlan() {
  daysGrid.innerHTML = currentPlan
    .map(
      ({ day, meals: dayMeals }, dayIndex) => `
        <article class="day-card">
          <h3>${day}</h3>
          ${meals.map(({ key }) => mealMarkup(dayMeals[key], dayIndex)).join("")}
        </article>
      `,
    )
    .join("");

  planSummary.textContent = "Built around 3-5 ingredients from your list.";
  emptyState.hidden = true;
  planContent.hidden = false;
  planBadge.textContent = planConfirmed ? "CHOSEN FOR YOUR WEEK" : "A FRESH PLAN";
  confirmButton.disabled = planConfirmed;
  confirmButton.textContent = planConfirmed ? "Meal plan chosen" : "Choose this meal plan";
  rerollButton.disabled = planConfirmed;
  renderShoppingList();
}

function getMissingIngredients() {
  if (!currentPlan) return [];

  const missingIngredients = new Set();
  currentPlan.forEach(({ meals: dayMeals }) => {
    meals.forEach(({ key }) => {
      const meal = dayMeals[key];
      meal.ingredients
        .filter((ingredient) => !meal.available.includes(ingredient))
        .forEach((ingredient) => missingIngredients.add(ingredient));
    });
  });

  return [...missingIngredients].sort((first, second) => first.localeCompare(second));
}

function renderShoppingList() {
  const ingredients = getMissingIngredients();
  shoppingItems.replaceChildren();
  shoppingItems.hidden = ingredients.length === 0;
  shoppingEmpty.hidden = ingredients.length !== 0;
  copyShoppingListButton.disabled = ingredients.length === 0;
  shoppingMessage.textContent = "";

  ingredients.forEach((ingredient, index) => {
    const item = document.createElement("li");
    const checkbox = document.createElement("input");
    const label = document.createElement("label");
    const checkboxId = `shopping-item-${index}`;

    checkbox.type = "checkbox";
    checkbox.id = checkboxId;
    checkbox.checked = checkedShoppingItems.has(ingredient);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        checkedShoppingItems.add(ingredient);
      } else {
        checkedShoppingItems.delete(ingredient);
      }
    });

    label.htmlFor = checkboxId;
    label.textContent = ingredient;
    item.append(checkbox, label);
    shoppingItems.append(item);
  });
}

function swapMeals(fromDayIndex, toDayIndex, mealKey) {
  if (
    !currentPlan ||
    !Number.isInteger(fromDayIndex) ||
    !Number.isInteger(toDayIndex) ||
    fromDayIndex < 0 ||
    toDayIndex < 0 ||
    fromDayIndex >= currentPlan.length ||
    toDayIndex >= currentPlan.length ||
    fromDayIndex === toDayIndex ||
    !meals.some(({ key }) => key === mealKey)
  ) {
    return false;
  }

  const sourceDay = currentPlan[fromDayIndex];
  const destinationDay = currentPlan[toDayIndex];
  [sourceDay.meals[mealKey], destinationDay.meals[mealKey]] = [
    destinationDay.meals[mealKey],
    sourceDay.meals[mealKey],
  ];

  renderPlan();
  const mealLabel = meals.find(({ key }) => key === mealKey).label.toLocaleLowerCase();
  confirmationMessage.textContent = `Swapped ${sourceDay.day} ${mealLabel} with ${destinationDay.day} ${mealLabel}.`;
  return true;
}

function focusMeal(dayIndex, mealKey) {
  daysGrid
    .querySelector(`.meal-card[data-day-index="${dayIndex}"][data-meal-type="${mealKey}"]`)
    ?.focus();
}

daysGrid.addEventListener("dragstart", (event) => {
  const card = event.target.closest(".meal-card");
  if (!card) return;

  draggedMeal = {
    dayIndex: Number(card.dataset.dayIndex),
    mealKey: card.dataset.mealType,
  };
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", `${draggedMeal.dayIndex}:${draggedMeal.mealKey}`);
  card.classList.add("is-dragging");
});

daysGrid.addEventListener("dragover", (event) => {
  if (!draggedMeal) return;

  event.preventDefault();
  event.dataTransfer.dropEffect = "none";
  const card = event.target.closest(".meal-card");
  if (!card || !draggedMeal || card.dataset.mealType !== draggedMeal.mealKey) return;
  if (Number(card.dataset.dayIndex) === draggedMeal.dayIndex) return;

  event.dataTransfer.dropEffect = "move";
  card.classList.add("is-drop-target");
});

daysGrid.addEventListener("dragleave", (event) => {
  const card = event.target.closest(".meal-card");
  if (card && !card.contains(event.relatedTarget)) card.classList.remove("is-drop-target");
});

daysGrid.addEventListener("drop", (event) => {
  if (!draggedMeal) return;

  event.preventDefault();
  const card = event.target.closest(".meal-card");
  if (!card || !draggedMeal || card.dataset.mealType !== draggedMeal.mealKey) return;

  const destinationDayIndex = Number(card.dataset.dayIndex);
  if (destinationDayIndex === draggedMeal.dayIndex) return;

  swapMeals(draggedMeal.dayIndex, destinationDayIndex, draggedMeal.mealKey);
});

daysGrid.addEventListener("dragend", () => {
  daysGrid.querySelectorAll(".is-dragging, .is-drop-target").forEach((card) => {
    card.classList.remove("is-dragging", "is-drop-target");
  });
  draggedMeal = null;
});

daysGrid.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

  const card = event.target.closest(".meal-card");
  if (!card) return;

  event.preventDefault();
  const fromDayIndex = Number(card.dataset.dayIndex);
  const toDayIndex = fromDayIndex + (event.key === "ArrowLeft" ? -1 : 1);
  const mealKey = card.dataset.mealType;

  if (swapMeals(fromDayIndex, toDayIndex, mealKey)) focusMeal(toDayIndex, mealKey);
});

function updateControls() {
  generateButton.disabled = readGroceries().length === 0;
}

function generatePlan() {
  const groceries = readGroceries();
  formMessage.textContent = "";
  confirmationMessage.textContent = "";
  shoppingMessage.textContent = "";

  if (groceries.length === 0) {
    formMessage.textContent = "Add a few groceries first so the meal ideas can use what you have.";
    return;
  }

  const result = makePlan(groceries);
  if (result.error) {
    formMessage.textContent = result.error;
    return;
  }

  currentPlan = result.plan;
  planConfirmed = false;
  checkedShoppingItems.clear();
  renderPlan();
}

copyShoppingListButton.addEventListener("click", async () => {
  const ingredients = getMissingIngredients();
  if (ingredients.length === 0) return;

  if (!navigator.clipboard?.writeText) {
    shoppingMessage.textContent = "Copying isn’t available here, but you can still check off the ingredients on this list.";
    return;
  }

  try {
    await navigator.clipboard.writeText(ingredients.join("\n"));
    shoppingMessage.textContent = "Shopping list copied.";
  } catch {
    shoppingMessage.textContent = "We couldn’t copy the list, but you can still check off the ingredients here.";
  }
});

generateButton.addEventListener("click", generatePlan);
rerollButton.addEventListener("click", generatePlan);

confirmButton.addEventListener("click", () => {
  if (!currentPlan || planConfirmed) return;

  planConfirmed = true;
  groceryInput.value = "";
  updateControls();
  renderPlan();
  confirmationMessage.textContent = "Your week is set. The grocery box is clear and ready for next time.";
});

groceryInput.addEventListener("input", () => {
  updateControls();
  formMessage.textContent = "";
});

updateControls();
