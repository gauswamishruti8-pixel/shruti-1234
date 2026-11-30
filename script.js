/* VEGETABLE RECIPES */

const recipes = {
    tomato: {
        name: "Tomato Curry",
        ingredients: "Tomato, Onion, Oil, Salt, Turmeric, Chilli Powder",
        time: "20 Minutes",
        steps: "Wash and chop tomatoes and onions. Heat oil. Add cumin, onion and spices. Add tomatoes and cook until soft. Serve hot."
    },

    potato: {
        name: "Potato Sabzi",
        ingredients: "Potato, Oil, Salt, Turmeric, Chilli",
        time: "25 Minutes",
        steps: "Peel and cut potatoes. Heat oil, add cumin and spices. Add potatoes and cook until soft. Garnish with coriander."
    },

    onion: {
        name: "Onion Masala",
        ingredients: "Onion, Tomato, Oil, Salt, Spices",
        time: "15 Minutes",
        steps: "Slice onions. Heat oil and cook onions until soft. Add tomatoes and spices. Cook well and serve."
    },

    carrot: {
        name: "Carrot Sabzi",
        ingredients: "Carrot, Oil, Salt, Cumin",
        time: "20 Minutes",
        steps: "Wash and chop carrots. Heat oil, add cumin and carrots. Add salt and cook until soft."
    },

    spinach: {
        name: "Palak Sabzi",
        ingredients: "Spinach, Garlic, Oil, Salt",
        time: "20 Minutes",
        steps: "Wash and chop spinach. Heat oil, add garlic and spinach. Add salt and cook until soft."
    },

    capsicum: {
        name: "Capsicum Sabzi",
        ingredients: "Capsicum, Onion, Oil, Salt, Spices",
        time: "20 Minutes",
        steps: "Cut capsicum and onion. Heat oil, add spices, onion and capsicum. Cook until soft."
    },

    cabbage: {
        name: "Cabbage Sabzi",
        ingredients: "Cabbage, Onion, Oil, Salt, Turmeric",
        time: "20 Minutes",
        steps: "Chop cabbage and onion. Heat oil, add spices and vegetables. Cook until soft."
    },

    cauliflower: {
        name: "Cauliflower Sabzi",
        ingredients: "Cauliflower, Potato, Oil, Salt, Spices",
        time: "25 Minutes",
        steps: "Cut cauliflower and potato. Heat oil, add spices and vegetables. Cover and cook until soft."
    },

    cucumber: {
        name: "Cucumber Salad",
        ingredients: "Cucumber, Lemon, Salt, Black Pepper",
        time: "10 Minutes",
        steps: "Wash and slice cucumber. Add lemon juice, salt and black pepper. Mix and serve fresh."
    },

    peas: {
        name: "Green Peas Masala",
        ingredients: "Green Peas, Onion, Tomato, Oil, Spices",
        time: "20 Minutes",
        steps: "Heat oil and cook onion and tomato. Add peas and spices. Add water and cook until peas are soft."
    },

    brinjal: {
        name: "Brinjal Sabzi",
        ingredients: "Brinjal, Onion, Oil, Salt, Spices",
        time: "25 Minutes",
        steps: "Wash and cut brinjal. Heat oil, add onion and spices. Add brinjal and cook until soft."
    },

    broccoli: {
        name: "Broccoli Sabzi",
        ingredients: "Broccoli, Garlic, Oil, Salt, Pepper",
        time: "15 Minutes",
        steps: "Wash and cut broccoli. Heat oil, add garlic and broccoli. Add salt and pepper and cook until tender."
    }
};


/* POPULAR RECIPES - 10 DISHES */

const popularRecipes = {

    paneer: {
        name: "Paneer Tikka",
        ingredients: "Paneer, Capsicum, Onion, Curd, Turmeric, Chilli Powder, Garam Masala, Lemon",
        time: "20 Minutes",
        steps: "Cut paneer and vegetables into cubes. Mix curd with spices and lemon. Coat paneer and vegetables. Cook in a pan until golden."
    },

    mixveg: {
        name: "Mix Veg Curry",
        ingredients: "Carrot, Potato, Peas, Capsicum, Onion, Tomato, Turmeric, Garam Masala",
        time: "30 Minutes",
        steps: "Wash and chop all vegetables. Heat oil and add cumin, onion and tomato. Add vegetables and spices. Add water and cook until soft."
    },

    paratha: {
        name: "Aloo Paratha",
        ingredients: "Wheat Flour, Potato, Green Chilli, Coriander, Salt, Cumin",
        time: "15 Minutes",
        steps: "Boil and mash potatoes. Add spices and coriander. Fill the mixture inside wheat dough. Roll and cook on a hot pan."
    },

    pulao: {
        name: "Veg Pulao",
        ingredients: "Rice, Carrot, Peas, Beans, Onion, Cumin, Garam Masala",
        time: "25 Minutes",
        steps: "Wash rice. Heat oil and add cumin and onion. Add chopped vegetables and spices. Add rice and water. Cook until rice is ready."
    },

    tomatosoup: {
        name: "Tomato Soup",
        ingredients: "Tomato, Onion, Garlic, Black Pepper, Salt, Butter",
        time: "20 Minutes",
        steps: "Boil tomatoes and onion until soft. Blend and strain. Heat butter, add garlic and blended mixture. Add salt and pepper and cook."
    },

    palak: {
        name: "Palak Paneer",
        ingredients: "Spinach, Paneer, Onion, Tomato, Garlic, Cumin, Cream",
        time: "25 Minutes",
        steps: "Wash and boil spinach. Blend into a smooth paste. Prepare onion and tomato masala. Add spinach and paneer cubes. Cook for a few minutes."
    },

    sandwich: {
        name: "Veg Sandwich",
        ingredients: "Bread, Cucumber, Tomato, Onion, Capsicum, Butter, Green Chutney",
        time: "15 Minutes",
        steps: "Spread butter and green chutney on bread. Add chopped vegetables. Cover with another bread slice and toast until crispy."
    },

    dosa: {
        name: "Masala Dosa",
        ingredients: "Dosa Batter, Potato, Onion, Mustard Seeds, Curry Leaves, Turmeric",
        time: "30 Minutes",
        steps: "Prepare potato masala using boiled potatoes, onion and spices. Spread dosa batter on a hot pan. Add potato masala and fold."
    },

    chole: {
        name: "Chole Masala",
        ingredients: "Chickpeas, Onion, Tomato, Ginger, Garlic, Chole Masala, Cumin",
        time: "35 Minutes",
        steps: "Soak and boil chickpeas until soft. Prepare onion and tomato masala. Add chole masala and chickpeas. Cook until gravy thickens."
    },

    biryani: {
        name: "Veg Biryani",
        ingredients: "Rice, Carrot, Peas, Beans, Potato, Onion, Biryani Masala, Mint",
        time: "35 Minutes",
        steps: "Cook vegetables with onion and biryani spices. Layer with cooked rice. Add mint and coriander. Cover and cook on low heat."
    }
};


/* PAGE CHANGE */

function showPage(pageId) {

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("mainWebsite").classList.add("hidden");

    document.getElementById(pageId).classList.remove("hidden");
}


/* SIGN UP */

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


/* SIGN IN */

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const user = JSON.parse(localStorage.getItem("smartRecipeUser"));

    if (user && user.email === email && user.password === password) {

        alert("Login Successful! Welcome " + user.name);

        showPage("mainWebsite");
        this.reset();

    } else {
        alert("Invalid Email or Password. Please Sign Up first.");
    }
});


/* LOGOUT */

function logout() {

    showPage("loginPage");

    alert("You have logged out successfully!");
}


/* MULTIPLE PHOTO UPLOAD */

const imageInput = document.getElementById("vegetableImage");
const previewContainer = document.getElementById("previewContainer");
const photoCount = document.getElementById("photoCount");

let uploadedPhotos = [];
let photoURLs = [];

imageInput.addEventListener("change", function() {

    const newFiles = Array.from(this.files);

    const validFiles = newFiles.filter(file =>
        file.type.startsWith("image/")
    );

    if (validFiles.length !== newFiles.length) {
        alert("Only image files are allowed!");
    }

    if (validFiles.length === 0) return;

    uploadedPhotos = uploadedPhotos.concat(validFiles);

    this.value = "";

    renderPreviews();

    document.getElementById("recipeResult").innerHTML = "";
});


/* SHOW PHOTO PREVIEWS */

function renderPreviews() {

    previewContainer.innerHTML = "";

    photoURLs.forEach(url => URL.revokeObjectURL(url));
    photoURLs = [];

    photoCount.innerText =
        uploadedPhotos.length + " photos selected";

    uploadedPhotos.forEach((file, index) => {

        const url = URL.createObjectURL(file);
        photoURLs.push(url);

        const item = document.createElement("div");
        item.className = "preview-item";

        const img = document.createElement("img");
        img.src = url;
        img.alt = "Uploaded vegetable";

        const name = document.createElement("p");
        name.textContent = file.name;

        const label = document.createElement("p");
        label.textContent = "Select Vegetable:";

        const select = document.createElement("select");
        select.className = "vegetable-select";
        select.dataset.index = index;

        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Choose Vegetable";

        select.appendChild(defaultOption);

        Object.keys(recipes).forEach(key => {

            const option = document.createElement("option");

            option.value = key;
            option.textContent = recipes[key].name;

            select.appendChild(option);
        });

        // Guess vegetable from filename

        const fileName = file.name.toLowerCase();

        for (let key of Object.keys(recipes)) {

            if (fileName.includes(key)) {
                select.value = key;
                break;
            }
        }

        item.appendChild(img);
        item.appendChild(name);
        item.appendChild(label);
        item.appendChild(select);

        previewContainer.appendChild(item);
    });
}


/* CANCEL ALL PHOTOS */

function cancelPhotos() {

    if (uploadedPhotos.length === 0) {
        alert("No photos to cancel!");
        return;
    }

    uploadedPhotos = [];

    photoURLs.forEach(url => URL.revokeObjectURL(url));
    photoURLs = [];

    imageInput.value = "";

    previewContainer.innerHTML = "";

    document.getElementById("recipeResult").innerHTML = "";

    photoCount.innerText = "No photos selected";

    alert("All uploaded photos cancelled!");
}


/* FIND VEGETABLE RECIPES */

function findRecipe() {

    if (uploadedPhotos.length === 0) {
        alert("Please upload vegetable photos first!");
        return;
    }

    const selects = document.querySelectorAll(".vegetable-select");
    const result = document.getElementById("recipeResult");

    const missing = Array.from(selects).some(select => !select.value);

    if (missing) {
        alert("Please select a vegetable for every uploaded photo!");
        return;
    }

    result.innerHTML =
        "<h2 class='recipe-heading'>🥗 Your Vegetable Recipes</h2>";

    uploadedPhotos.forEach((file, index) => {

        const select = document.querySelector(
            `.vegetable-select[data-index="${index}"]`
        );

        const vegetable = select.value;
        const recipe = recipes[vegetable];
        const url = photoURLs[index];

        const card = document.createElement("div");
        card.className = "result-card";

        const heading = document.createElement("h2");
        heading.textContent = recipe.name;

        const img = document.createElement("img");
        img.src = url;
        img.className = "recipe-photo";
        img.alt = recipe.name;

        const fileText = document.createElement("p");
        fileText.textContent = "Uploaded Photo: " + file.name;

        const ingredients = document.createElement("p");
        ingredients.textContent = "Ingredients: " + recipe.ingredients;

        const time = document.createElement("p");
        time.textContent = "Cooking Time: " + recipe.time;

        const viewButton = document.createElement("button");
        viewButton.className = "view-btn";
        viewButton.textContent = "View Recipe";

        const details = document.createElement("div");
        details.className = "recipe-details hidden";

        const preparation = document.createElement("p");
        preparation.textContent = "Preparation: " + recipe.steps;

        details.appendChild(preparation);

        viewButton.addEventListener("click", function() {

            details.classList.toggle("hidden");

            viewButton.textContent =
                details.classList.contains("hidden")
                ? "View Recipe"
                : "Hide Recipe";
        });

        card.appendChild(heading);
        card.appendChild(img);
        card.appendChild(fileText);
        card.appendChild(ingredients);
        card.appendChild(time);
        card.appendChild(viewButton);
        card.appendChild(details);

        result.appendChild(card);
    });

    result.scrollIntoView({ behavior: "smooth" });
}


/* POPULAR RECIPE BUTTONS */

function showPopularRecipe(type) {

    const recipe = popularRecipes[type];

    if (!recipe) return;

    const result = document.getElementById("popularResult");

    result.innerHTML = `
        <div class="result-card">
            <h2>🍲 ${recipe.name}</h2>

            <p><b>⏱ Cooking Time:</b> ${recipe.time}</p>

            <div class="recipe-details">
                <p><b>🥕 Ingredients:</b></p>
                <p>${recipe.ingredients}</p>
            </div>

            <div class="recipe-details">
                <p><b>👨‍🍳 Preparation:</b></p>
                <p>${recipe.steps}</p>
            </div>
        </div>
    `;

    result.scrollIntoView({ behavior: "smooth" });
}


/* CONTACT FORM */

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    document.getElementById("contactMessage").innerText =
        "Thank you! Your message has been submitted successfully.";

    this.reset();
});
