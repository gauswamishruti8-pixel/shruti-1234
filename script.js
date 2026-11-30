
const recipes = [
  {
    name: "Pizza",
    category: "Dinner",
    time: "30 Minutes",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    ingredients: ["Pizza Base", "Cheese", "Tomato Sauce", "Vegetables"],
    steps: ["Spread sauce on pizza base.", "Add vegetables and cheese.", "Bake until ready."]
  },
  {
    name: "Burger",
    category: "Lunch",
    time: "20 Minutes",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    ingredients: ["Burger Bun", "Potato Patty", "Cheese", "Lettuce"],
    steps: ["Cook the patty.", "Toast the bun.", "Add cheese and vegetables."]
  },
  {
    name: "Pasta",
    category: "Dinner",
    time: "25 Minutes",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    ingredients: ["Pasta", "Tomato Sauce", "Garlic", "Cheese"],
    steps: ["Boil pasta.", "Prepare tomato sauce.", "Mix everything together."]
  },
  {
    name: "Pancakes",
    category: "Breakfast",
    time: "15 Minutes",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600",
    ingredients: ["Flour", "Milk", "Sugar", "Egg"],
    steps: ["Mix all ingredients.", "Pour batter into pan.", "Cook both sides."]
  },
  {
    name: "Chocolate Cake",
    category: "Dessert",
    time: "45 Minutes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
    ingredients: ["Flour", "Cocoa", "Sugar", "Milk"],
    steps: ["Mix ingredients.", "Prepare cake batter.", "Bake until cooked."]
  },
  {
    name: "Healthy Salad",
    category: "Lunch",
    time: "10 Minutes",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    ingredients: ["Lettuce", "Tomato", "Cucumber", "Lemon"],
    steps: ["Wash vegetables.", "Cut vegetables.", "Mix and add lemon."]
  }
];

let category = "All";

let favourites = JSON.parse(
  localStorage.getItem("favourites") || "[]"
);

function showRecipes() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = recipes.filter(recipe =>
    (category === "All" || recipe.category === category) &&
    recipe.name.toLowerCase().includes(search)
  );

  document.getElementById("recipeList").innerHTML =
    filtered.map(recipe => {
      const index = recipes.indexOf(recipe);

      return `
        <div class="card" onclick="openRecipe(${index})">
          <img src="${recipe.image}" alt="${recipe.name}">
          <div class="card-info">
            <button class="fav"
              onclick="toggleFav(event, ${index})">
              ${favourites.includes(index) ? "❤️" : "🤍"}
            </button>
            <h3>${recipe.name}</h3>
            <p>${recipe.category} • ⏱️ ${recipe.time}</p>
          </div>
        </div>
      `;
    }).join("") || "<p>No recipes found!</p>";
}

function filterRecipes(selected) {
  category = selected;
  showRecipes();
}

function toggleFav(event, index) {
  event.stopPropagation();

  if (favourites.includes(index)) {
    favourites = favourites.filter(x => x !== index);
  } else {
    favourites.push(index);
  }

  localStorage.setItem("favourites", JSON.stringify(favourites));
  showRecipes();
}

function openRecipe(index) {
  const recipe = recipes[index];

  document.getElementById("recipeDetails").innerHTML = `
    <h2>${recipe.name}</h2>
    <img src="${recipe.image}" alt="${recipe.name}">
    <p>⏱️ Cooking Time: ${recipe.time}</p>

    <h3>🥗 Ingredients</h3>
    <ul>
      ${recipe.ingredients.map(x => `<li>${x}</li>`).join("")}
    </ul>

    <h3>👨‍🍳 Preparation Steps</h3>
    <ol>
      ${recipe.steps.map(x => `<li>${x}</li>`).join("")}
    </ol>
  `;

  document.getElementById("recipeModal").style.display = "block";
}

function closeRecipe() {
  document.getElementById("recipeModal").style.display = "none";
}

document.getElementById("search").addEventListener("input", showRecipes);

showRecipes();
