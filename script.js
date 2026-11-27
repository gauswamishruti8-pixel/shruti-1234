// ALL VEGETARIAN RECIPES

const recipes = {
    tomato: {
        name: "Tomato Curry",
        ingredients: "Tomato, Onion, Oil, Salt",
        spices: "Turmeric, Chilli, Cumin",
        time: "20 Minutes",
        steps: "Cook onion in oil. Add tomato, spices and salt. Cook until soft."
    },

    potato: {
        name: "Potato Sabzi",
        ingredients: "Potato, Oil, Salt",
        spices: "Turmeric, Chilli, Cumin",
        time: "25 Minutes",
        steps: "Cut potatoes and cook with oil, spices and water until soft."
    },

    onion: {
        name: "Onion Masala",
        ingredients: "Onion, Tomato, Oil, Salt",
        spices: "Turmeric, Chilli, Cumin",
        time: "15 Minutes",
        steps: "Cook onion in oil. Add tomato and spices."
    },

    carrot: {
        name: "Carrot Sabzi",
        ingredients: "Carrot, Oil, Salt",
        spices: "Cumin, Turmeric, Coriander Powder",
        time: "20 Minutes",
        steps: "Cut carrots and cook with oil and spices."
    },

    spinach: {
        name: "Palak Sabzi",
        ingredients: "Spinach, Garlic, Oil, Salt",
        spices: "Cumin, Turmeric",
        time: "20 Minutes",
        steps: "Wash and chop spinach. Cook with garlic and spices."
    },

    capsicum: {
        name: "Capsicum Sabzi",
        ingredients: "Capsicum, Onion, Oil, Salt",
        spices: "Turmeric, Chilli, Coriander Powder",
        time: "20 Minutes",
        steps: "Cut capsicum and onion. Cook with oil and spices."
    },

    cauliflower: {
        name: "Aloo Gobi",
        ingredients: "Cauliflower, Potato, Oil, Salt",
        spices: "Turmeric, Chilli, Cumin",
        time: "30 Minutes",
        steps: "Cut cauliflower and potato. Cook with oil and spices."
    },

    peas: {
        name: "Matar Masala",
        ingredients: "Green Peas, Onion, Tomato",
        spices: "Turmeric, Chilli, Garam Masala",
        time: "25 Minutes",
        steps: "Cook onion and tomato with spices. Add peas."
    },

    brinjal: {
        name: "Baingan Sabzi",
        ingredients: "Brinjal, Oil, Salt",
        spices: "Turmeric, Chilli, Cumin",
        time: "25 Minutes",
        steps: "Cut brinjal. Cook with oil and spices until soft."
    },

    cucumber: {
        name: "Cucumber Salad",
        ingredients: "Cucumber, Lemon, Salt",
        spices: "Black Pepper, Roasted Cumin",
        time: "10 Minutes",
        steps: "Slice cucumber and mix with lemon juice and spices."
    },

    cabbage: {
        name: "Cabbage Sabzi",
        ingredients: "Cabbage, Oil, Salt",
        spices: "Mustard Seeds, Turmeric, Chilli",
        time: "20 Minutes",
        steps: "Shred cabbage and cook with oil and spices."
    },

    okra: {
        name: "Bhindi Masala",
        ingredients: "Okra, Oil, Salt",
        spices: "Turmeric, Chilli, Coriander Powder",
        time: "25 Minutes",
        steps: "Cut okra and cook with oil and spices."
    },

    pumpkin: {
        name: "Pumpkin Sabzi",
        ingredients: "Pumpkin, Oil, Salt",
        spices: "Cumin, Turmeric, Chilli",
        time: "25 Minutes",
        steps: "Cut pumpkin and cook with spices until soft."
    },

    beans: {
        name: "Green Beans Sabzi",
        ingredients: "Green Beans, Oil, Salt",
        spices: "Cumin, Turmeric, Coriander Powder",
        time: "25 Minutes",
        steps: "Cut beans and cook with oil and spices."
    },

    garlic: {
        name: "Garlic Jeera Sabzi",
        ingredients: "Garlic, Oil, Salt",
        spices: "Cumin, Turmeric, Chilli",
        time: "15 Minutes",
        steps: "Cook peeled garlic with cumin, oil and spices."
    }
};


// VEGETABLE NAMES

const aliases = {
    tomato: ["tomato", "tamatar"],
    potato: ["potato", "aloo", "batata"],
    onion: ["onion", "pyaz", "dungli"],
    carrot: ["carrot", "gajar"],
    spinach: ["spinach", "palak"],
    capsicum: ["capsicum", "shimla"],
    cauliflower: ["cauliflower", "gobi"],
    peas: ["peas", "matar"],
    brinjal: ["brinjal", "eggplant", "baingan"],
    cucumber: ["cucumber", "kakdi"],
    cabbage: ["cabbage", "patta"],
    okra: ["okra", "bhindi"],
    pumpkin: ["pumpkin", "kaddu"],
    beans: ["beans", "fansi"],
    garlic: ["garlic", "lahsun"]
};


// PAGE NAVIGATION

function showPage(pageId) {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("mainWebsite").classList.add("hidden");

    document.getElementById(pageId).classList.remove("hidden");
}


// SIGNUP

document.getElementById("signupForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    const user = { name, email, password };

    localStorage.setItem("smartRecipeUser", JSON.stringify(user));

    alert("Account Created Successfully!");

    this.reset();
    showPage("loginPage");
});


// LOGIN

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const saved = localStorage.getItem("smartRecipeUser");
    const user = saved ? JSON.parse(saved) : null;

    if (user && user.email === email && user.password === password) {

        alert("Welcome " + user.name + "!");

        showPage("mainWebsite");
        this.reset();

    } else {
        alert("Invalid email or password. Please create an account first.");
    }
});


// LOGOUT

function logout() {
    showPage("loginPage");
    alert("Logged out successfully!");
}


// MULTIPLE IMAGE UPLOAD

const imageInput = document.getElementById("vegetableImage");

const previewContainer = document.getElementById("previewContainer");

imageInput.addEventListener("change", function() {

    previewContainer.innerHTML = "";

    document.getElementById("recipeResult").innerHTML = "";

    const files = Array.from(this.files);

    if (files.some(file => !file.type.startsWith("image/"))) {
        alert("Please select image files only.");
        this.value = "";
        return;
    }

    files.forEach(file => {

        const reader = new FileReader();

        reader.onload = function(e) {

            const card = document.createElement("div");
            card.className = "preview-card";

            const img = document.createElement("img");
            img.src = e.target.result;
            img.alt = file.name;

            const caption = document.createElement("p");
            caption.textContent = file.name;

            card.append(img, caption);

            previewContainer.appendChild(card);
        };

        reader.readAsDataURL(file);
    });
});


// FIND ALL MATCHING RECIPES

function findRecipe() {

    const files = Array.from(imageInput.files);

    const result = document.getElementById("recipeResult");

    const typedNames = document.getElementById("vegetableNames").value.toLowerCase();

    if (files.length === 0 && !typedNames.trim()) {
        alert("Please upload photos or enter vegetable names!");
        return;
    }

    const allNames = [
        ...files.map(file => file.name.toLowerCase()),
        typedNames
    ].join(" ");

    const found = new Set();

    Object.keys(aliases).forEach(vegetable => {

        if (aliases[vegetable].some(alias =>
            allNames.includes(alias)
        )) {
            found.add(vegetable);
        }

    });

    if (found.size === 0) {

        result.innerHTML = `
            <div class="result-card">
                <h2>No Vegetable Found</h2>
                <p>Please enter vegetable names shown in your photos.</p>
                <p>Example: tomato, potato, onion, palak, bhindi.</p>
            </div>
        `;

        return;
    }

    const suggestions = [];

    // COMBINATION RECIPES

    if (found.has("potato") && found.has("cauliflower")) {
        suggestions.push(recipes.cauliflower);
    }

    if (found.has("tomato") && found.has("onion")) {
        suggestions.push({
            name: "Tomato Onion Curry",
            ingredients: "Tomato, Onion, Oil, Salt",
            spices: "Turmeric, Chilli, Cumin",
            time: "20 Minutes",
            steps: "Cook onion and tomato with spices until soft."
        });
    }

    if (found.has("potato") && found.has("peas")) {
        suggestions.push({
            name: "Aloo Matar",
            ingredients: "Potato, Green Peas, Tomato",
            spices: "Turmeric, Chilli, Garam Masala",
            time: "25 Minutes",
            steps: "Cook potato and peas with tomato and spices."
        });
    }

    if (found.has("potato") && found.has("spinach")) {
        suggestions.push({
            name: "Aloo Palak",
            ingredients: "Potato, Spinach, Onion",
            spices: "Turmeric, Chilli, Cumin",
            time: "25 Minutes",
            steps: "Cook potatoes and spinach with spices."
        });
    }

    // INDIVIDUAL VEGETABLE RECIPES

    found.forEach(vegetable => {
        suggestions.push(recipes[vegetable]);
    });

    // REMOVE DUPLICATES

    const uniqueRecipes = [
        ...new Map(
            suggestions.map(recipe => [recipe.name, recipe])
        ).values()
    ];

    result.innerHTML = `
        <h2>🥗 Your Recipe Suggestions</h2>

        <p><b>Vegetables:</b> ${[...found].join(", ")}</p>

        <p><b>Total Recipes:</b> ${uniqueRecipes.length}</p>

        ${uniqueRecipes.map(recipe => `
            <div class="result-card">

                <h2>🍲 ${recipe.name}</h2>

                <p><b>Ingredients:</b> ${recipe.ingredients}</p>

                <p><b>Masala:</b> ${recipe.spices}</p>

                <p><b>Cooking Time:</b> ${recipe.time}</p>

                <p><b>Preparation:</b> ${recipe.steps}</p>

            </div>
        `).join("")}
    `;
}


// CLEAR PHOTOS

function clearPhotos() {

    imageInput.value = "";

    document.getElementById("vegetableNames").value = "";

    previewContainer.innerHTML = "";

    document.getElementById("recipeResult").innerHTML = "";
}


// POPULAR RECIPE PHOTOS

const popularTypes = [
    "tomato",
    "potato",
    "onion",
    "spinach",
    "carrot",
    "capsicum",
    "cauliflower",
    "peas",
    "brinjal",
    "cucumber",
    "cabbage",
    "okra",
    "pumpkin",
    "beans",
    "garlic"
];


// RECIPE IMAGE LINKS

const recipePhotos = {

    tomato: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",

    potato: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500",

    onion: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500",

    spinach: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500",

    carrot: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500",

    capsicum: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500",

    cauliflower: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500",

    peas: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=500",

    brinjal: "https://images.unsplash.com/photo-1659261200821-7a0a6c4c9d76?w=500",

    cucumber: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500",

    cabbage: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500",

    okra: "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500",

    pumpkin: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500",

    beans: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=500",

    garlic: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500"
};


// DISPLAY POPULAR RECIPES

const popularGrid = document.getElementById("popularGrid");

popularTypes.forEach(type => {

    const recipe = recipes[type];

    const card = document.createElement("div");
    card.className = "recipe-card";

    const img = document.createElement("img");
    img.src = recipePhotos[type];
    img.alt = recipe.name;
    img.loading = "lazy";

    const title = document.createElement("h2");
    title.textContent = recipe.name;

    const description = document.createElement("p");
    description.textContent = "⏰ " + recipe.time;

    const button = document.createElement("button");
    button.textContent = "View Recipe";

    button.addEventListener("click", () => {
        showPopularRecipe(type);
    });

    card.append(img, title, description, button);

    popularGrid.appendChild(card);

});


// VIEW POPULAR RECIPE

function showPopularRecipe(type) {

    const recipe = recipes[type];

    const result = document.getElementById("popularResult");

    result.innerHTML = `
        <div class="result-card">

            <h2>🍲 ${recipe.name}</h2>

            <p><b>Ingredients:</b> ${recipe.ingredients}</p>

            <p><b>Masala:</b> ${recipe.spices}</p>

            <p><b>Cooking Time:</b> ${recipe.time}</p>

            <p><b>Preparation:</b> ${recipe.steps}</p>

        </div>
    `;

    result.scrollIntoView({ behavior: "smooth" });
}


// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    document.getElementById("contactMessage").textContent =
        "Thank you! Your message has been submitted successfully.";

    this.reset();
});
