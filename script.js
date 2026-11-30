
const ADMIN_EMAIL = "admin@smartrecipe.com";
const ADMIN_PASSWORD = "Admin123";

// PAGE CONTROL
function showPage(page) {
  document.querySelectorAll(
    "#loginPage, #signupPage, #homePage, #adminPage"
  ).forEach(p => p.classList.add("hidden"));

  document.getElementById(page).classList.remove("hidden");
}

// DEFAULT RECIPES
const defaultRecipes = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    category: "Lunch",
    time: "30 min",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
    ingredients: ["Paneer", "Tomato", "Onion", "Butter", "Cream"],
    steps: ["Chop onion and tomato.", "Prepare tomato gravy.", "Add butter and spices.", "Add paneer and cook for 10 minutes."]
  },
  {
    id: 2,
    name: "Veg Biryani",
    category: "Lunch",
    time: "40 min",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
    ingredients: ["Rice", "Carrot", "Peas", "Beans", "Biryani Masala"],
    steps: ["Wash the rice.", "Cook vegetables with spices.", "Add rice and water.", "Cook until ready."]
  },
  {
    id: 3,
    name: "Masala Dosa",
    category: "Breakfast",
    time: "25 min",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
    ingredients: ["Dosa Batter", "Potato", "Onion", "Spices"],
    steps: ["Prepare potato masala.", "Heat a pan.", "Spread dosa batter.", "Add masala and serve."]
  },
  {
    id: 4,
    name: "Pav Bhaji",
    category: "Snacks",
    time: "35 min",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600",
    ingredients: ["Potato", "Cauliflower", "Peas", "Tomato", "Butter"],
    steps: ["Boil vegetables.", "Mash vegetables.", "Add masala.", "Cook and serve with pav."]
  },
  {
    id: 5,
    name: "Mix Veg Curry",
    category: "Dinner",
    time: "30 min",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    ingredients: ["Carrot", "Beans", "Peas", "Tomato", "Onion"],
    steps: ["Cut vegetables.", "Prepare gravy.", "Add vegetables.", "Cook until soft."]
  }
];

let recipes = JSON.parse(localStorage.getItem("recipes"));

if (!Array.isArray(recipes)) {
  recipes = defaultRecipes;
  saveRecipes();
}

let favorites = JSON.parse(
  localStorage.getItem("favorites") || "[]"
);

let currentCategory = "All";
let currentUser = null;

// SAVE RECIPES
function saveRecipes() {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}

// CREATE ACCOUNT
document.getElementById("signupForm")
.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = signupName.value.trim();
  const email = signupEmail.value.trim().toLowerCase();
  const password = signupPassword.value;

  let users = JSON.parse(
    localStorage.getItem("users") || "[]"
  );

  if (email === ADMIN_EMAIL) {
    alert("This email is reserved for admin.");
    return;
  }

  if (users.some(u => u.email === email)) {
    alert("Email already registered!");
    return;
  }

  users.push({name, email, password});

  localStorage.setItem("users", JSON.stringify(users));

  alert("Account Created Successfully!");

  this.reset();
  showPage("loginPage");
});

// LOGIN
document.getElementById("loginForm")
.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = loginEmail.value.trim().toLowerCase();
  const password = loginPassword.value;

  // ADMIN LOGIN
  if (email === ADMIN_EMAIL &&
      password === ADMIN_PASSWORD) {

    currentUser = {
      name: "Admin",
      email: email,
      role: "admin"
    };

    sessionStorage.setItem(
      "currentUser",
      JSON.stringify(currentUser)
    );

    openAdmin();
    return;
  }

  // USER LOGIN
  const users = JSON.parse(
    localStorage.getItem("users") || "[]"
  );

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    alert("Invalid Email or Password!");
    return;
  }

  currentUser = {
    name: user.name,
    email: user.email,
    role: "user"
  };

  sessionStorage.setItem(
    "currentUser",
    JSON.stringify(currentUser)
  );

  showHome();
});

// HOME PAGE
function showHome() {
  if (!currentUser) return;

  showPage("homePage");

  document.getElementById("welcome").textContent =
    "Welcome, " + currentUser.name;

  document.getElementById("adminButton")
    .classList.toggle(
      "hidden",
      currentUser.role !== "admin"
    );

  renderRecipes();
}

// ADMIN ACCESS
function openAdmin() {
  if (!currentUser || currentUser.role !== "admin") {
    alert("Admin access only!");
    return;
  }

  showPage("adminPage");
  renderAdminRecipes();
}

// LOGOUT
function logout() {
  currentUser = null;
  sessionStorage.removeItem("currentUser");
  showPage("loginPage");
}

// THEME CHANGE
function changeTheme(theme) {
  document.body.className =
    theme === "purple" ? "" : theme;

  localStorage.setItem("theme", theme);
}

// CATEGORY FILTER
function filterCategory(category, button) {
  currentCategory = category;

  document.querySelectorAll(".categories button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");

  renderRecipes();
}

// RENDER RECIPES
function renderRecipes() {
  const grid = document.getElementById("recipeGrid");
  const search = document.getElementById("searchInput")
    .value.toLowerCase();

  const filtered = recipes.filter(recipe => {
    const matchesSearch =
      recipe.name.toLowerCase().includes(search);

    const matchesCategory =
      currentCategory === "All" ||
      (currentCategory === "Favorites"
        ? favorites.includes(recipe.id)
        : recipe.category === currentCategory);

    return matchesSearch && matchesCategory;
  });

  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.textContent = "No Recipes Found!";
    return;
  }

  filtered.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    const img = document.createElement("img");
    img.src = recipe.image ||
      "https://placehold.co/600x400?text=Veg+Recipe";
    img.alt = recipe.name;
    img.onerror = () => {
      img.src = "https://placehold.co/600x400?text=Recipe";
    };

    const info = document.createElement("div");
    info.className = "recipe-info";

    const title = document.createElement("h3");
    title.textContent = recipe.name;

    const details = document.createElement("p");
    details.textContent =
      recipe.category + " | " + recipe.time;

    const actions = document.createElement("div");
    actions.className = "recipe-actions";

    const view = document.createElement("button");
    view.textContent = "View Recipe";
    view.onclick = () => openRecipe(recipe.id);

    const fav = document.createElement("button");
    fav.className = "fav";
    fav.textContent =
      favorites.includes(recipe.id) ? "❤️" : "♡";
    fav.onclick = () => toggleFavorite(recipe.id);

    actions.append(view, fav);
    info.append(title, details, actions);
    card.append(img, info);

    grid.appendChild(card);
  });
}

// FAVORITES
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(x => x !== id);
  } else {
    favorites.push(id);
  }

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );

  renderRecipes();
}

// RECIPE DETAILS
function openRecipe(id) {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;

  const box = document.getElementById("modalDetails");
  box.innerHTML = "";

  const title = document.createElement("h2");
  title.textContent = recipe.name;

  const img = document.createElement("img");
  img.src = recipe.image ||
    "https://placehold.co/600x400?text=Recipe";
  img.onerror = () => {
    img.src = "https://placehold.co/600x400?text=Recipe";
  };

  const time = document.createElement("p");
  time.textContent = "Cooking Time: " + recipe.time;

  const h1 = document.createElement("h3");
  h1.textContent = "Ingredients";

  const ul = document.createElement("ul");

  recipe.ingredients.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });

  const h2 = document.createElement("h3");
  h2.textContent = "Cooking Instructions";

  const ol = document.createElement("ol");

  recipe.steps.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ol.appendChild(li);
  });

  box.append(title, img, time, h1, ul, h2, ol);

  document.getElementById("recipeModal")
    .classList.remove("hidden");
}

function closeModal() {
  document.getElementById("recipeModal")
    .classList.add("hidden");
}

// ADMIN: ADD NEW RECIPE
document.getElementById("recipeForm")
.addEventListener("submit", function(e) {
  e.preventDefault();

  if (!currentUser || currentUser.role !== "admin") {
    alert("Admin access only!");
    return;
  }

  const name = recipeName.value.trim();
  const category = recipeCategory.value;
  const time = recipeTime.value.trim();
  const image = recipeImage.value.trim();

  const ingredients = recipeIngredients.value
    .split(",")
    .map(x => x.trim())
    .filter(Boolean);

  const steps = recipeSteps.value
    .split("\n")
    .map(x => x.trim())
    .filter(Boolean);

  if (!name || !category || !time ||
      ingredients.length === 0 || steps.length === 0) {
    alert("Please fill all required fields!");
    return;
  }

  recipes.push({
    id: Date.now(),
    name,
    category,
    time,
    image: image || "https://placehold.co/600x400?text=Recipe",
    ingredients,
    steps
  });

  saveRecipes();

  alert("New Recipe Added Successfully!");

  this.reset();
  renderAdminRecipes();
});

// ADMIN: SHOW RECIPE LIST
function renderAdminRecipes() {
  const list = document.getElementById("adminRecipeList");
  list.innerHTML = "";

  if (recipes.length === 0) {
    list.textContent = "No Recipes Available";
    return;
  }

  recipes.forEach(recipe => {
    const item = document.createElement("div");
    item.className = "admin-item";

    const title = document.createElement("h3");
    title.textContent = recipe.name;

    const category = document.createElement("p");
    category.textContent = recipe.category;

    const time = document.createElement("p");
    time.textContent = recipe.time;

    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "Delete Recipe";

    del.onclick = () => deleteRecipe(recipe.id);

    item.append(title, category, time, del);
    list.appendChild(item);
  });
}

// ADMIN: DELETE RECIPE
function deleteRecipe(id) {
  if (!currentUser || currentUser.role !== "admin") {
    alert("Admin access only!");
    return;
  }

  if (!confirm("Are you sure you want to delete this recipe?")) {
    return;
  }

  recipes = recipes.filter(r => r.id !== id);
  favorites = favorites.filter(x => x !== id);

  saveRecipes();

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );

  renderAdminRecipes();
  renderRecipes();

  alert("Recipe Deleted Successfully!");
}

// CLOSE MODAL ON BACKGROUND CLICK
document.getElementById("recipeModal")
.addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

// RESTORE SESSION
const savedUser = sessionStorage.getItem("currentUser");

if (savedUser) {
  try {
    currentUser = JSON.parse(savedUser);

    if (currentUser.role === "admin") {
      openAdmin();
    } else if (currentUser.role === "user") {
      showHome();
    } else {
      logout();
    }
  } catch {
    logout();
  }
} else {
  showPage("loginPage");
}

// RESTORE THEME
changeTheme(localStorage.getItem("theme") || "purple");
