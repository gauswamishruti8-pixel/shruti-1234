/* ================= VEGETABLE RECIPES ================= */

const recipes = {
    tomato: {
        name: "Tomato Curry",
        ingredients: "Tomato, Onion, Oil, Salt, Turmeric, Chilli Powder",
        time: "20 Minutes",
        steps: "Wash and chop tomatoes and onions. Heat oil in a pan. Add cumin, onion and spices. Add tomatoes and cook until soft. Serve hot with roti."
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
        steps: "Heat oil and cook onion and tomato. Add peas and spices. Add a little water and cook until peas are soft."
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


/* ================= POPULAR RECIPES ================= */

const popularRecipes = {

    salad: {
        name: "Vegetable Salad",
        time: "10 Minutes",
        ingredients: "Cucumber, Tomato, Onion, Carrot, Lemon, Salt, Black Pepper",
        steps: "Wash and chop all vegetables. Mix them in a bowl. Add lemon juice, salt and black pepper. Mix well and serve fresh."
    },

    soup: {
        name: "Vegetable Soup",
        time: "20 Minutes",
        ingredients: "Carrot, Cabbage, Beans, Onion, Garlic, Salt, Pepper",
        steps: "Chop all vegetables. Cook onion and garlic in a pan. Add vegetables and water. Add salt and pepper. Cook until vegetables become soft."
    },

    bowl: {
        name: "Healthy Bowl",
        time: "15 Minutes",
        ingredients: "Lettuce, Cucumber, Tomato, Carrot, Corn, Lemon",
        steps: "Wash and chop all vegetables. Add boiled corn. Mix everything in a bowl. Add lemon juice and seasoning."
    },

    pasta: {
        name: "Vegetable Pasta",
        time: "25 Minutes",
        ingredients: "Pasta, Onion, Capsicum, Tomato, Garlic, Salt, Chilli Flakes, Oregano",
        steps: "Boil pasta. Heat oil and cook garlic, onion and vegetables. Add tomato sauce and spices. Add boiled pasta and mix well."
    },

    potato: {
        name: "Potato Sabzi",
        time: "20 Minutes",
        ingredients: "Potato, Oil, Cumin, Turmeric, Red Chilli Powder, Salt, Coriander",
        steps: "Cut potatoes into small pieces. Heat oil and add cumin. Add potatoes and spices. Cover and cook until soft. Garnish with coriander."
    },

    paneer: {
        name: "Paneer Curry",
        time: "30 Minutes",
        ingredients: "Paneer, Onion, Tomato, Ginger, Garlic, Oil, Turmeric, Chilli Powder, Garam Masala",
        steps: "Prepare onion and tomato gravy. Add ginger, garlic and spices. Add paneer pieces and a little water. Cook for a few minutes."
    },

    samosa: {
        name: "Vegetable Samosa",
        time: "35 Minutes",
        ingredients: "Potato, Peas, Flour, Oil, Cumin, Coriander Powder, Salt, Chilli Powder",
        steps: "Prepare a filling using boiled potato, peas and spices. Fill the dough with the mixture. Shape into samosas and cook until golden."
    },

    fresh: {
        name: "Fresh Salad",
        time: "10 Minutes",
        ingredients: "Cucumber, Tomato, Onion, Lettuce, Lemon, Salt, Pepper",
        steps: "Wash and cut all vegetables. Put them in a bowl. Add lemon juice, salt and pepper. Mix and serve."
    },

    curry: {
        name: "Vegetable Curry",
        time: "25 Minutes",
        ingredients: "Carrot, Potato, Peas, Beans, Onion, Tomato, Turmeric, Salt, Garam Masala",
        steps: "Heat oil and cook onion and tomato. Add spices and chopped vegetables. Add water and cook until vegetables are soft."
    },

    pulao: {
        name: "Vegetable Pulao",
        time: "30 Minutes",
        ingredients: "Rice, Carrot, Peas, Beans, Onion, Cumin, Bay Leaf, Salt, Garam Masala",
        steps: "Wash rice. Heat oil and add cumin and bay leaf. Add vegetables and spices. Add rice and water. Cook until rice is ready."
    },

    kofta: {
        name: "Veg Kofta",
        time: "35 Minutes",
        ingredients: "Potato, Carrot, Cabbage, Besan, Salt, Chilli Powder, Turmeric, Oil",
        steps: "Mix grated vegetables with besan and spices. Shape into small balls. Cook until golden. Serve with tomato gravy."
    },

    dal: {
        name: "Dal Tadka",
        time: "25 Minutes",
        ingredients: "Toor Dal, Tomato, Onion, Garlic, Cumin, Turmeric, Salt, Ghee, Red Chilli",
        steps: "Wash and cook dal until soft. Heat ghee in a pan. Add cumin, garlic, onion, tomato and spices. Add this tadka to the cooked dal."
    },

    stuffedCapsicum: {
        name: "Stuffed Capsicum",
        time: "30 Minutes",
        ingredients: "Capsicum, Potato, Onion, Cumin, Turmeric, Chilli Powder, Salt, Coriander",
        steps: "Prepare potato filling with onion and spices. Remove the seeds from capsicum. Fill each capsicum with the mixture. Cook covered until soft."
    },

    manchurian: {
        name: "Veg Manchurian",
        time: "35 Minutes",
        ingredients: "Cabbage, Carrot, Capsicum, Corn Flour, Maida, Garlic, Soy Sauce, Tomato Sauce",
        steps: "Mix grated vegetables with flour and make small balls. Cook until golden. Prepare sauce using garlic, soy sauce and tomato sauce. Add the balls and mix."
    },

    thepla: {
        name: "Methi Thepla",
        time: "25 Minutes",
        ingredients: "Wheat Flour, Methi Leaves, Curd, Turmeric, Chilli Powder, Sesame Seeds, Salt, Oil",
        steps: "Mix wheat flour, chopped methi leaves, curd and spices. Make a soft dough. Roll into thin theplas and cook on a tawa with a little oil."
    }
};


/* ================= PAGE CHANGE ================= */

function showPage(pageId) {

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("mainWebsite").classList.add("hidden");

    document.getElementById(pageId).classList.remove("hidden");
}


/* ================= SIGN UP ================= */

document.getElementById("signupForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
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


/* ================= SIGN IN ================= */

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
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


/* ================= LOGOUT ================= */

function logout() {
    showPage("loginPage");
    alert("You have logged out successfully!");
}


/* ================= MULTIPLE PHOTO UPLOAD ================= */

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


/* ================= PHOTO PREVIEW ================= */

function renderPreviews() {

    previewContainer.innerHTML = "";

    photoURLs.forEach(url => URL.revokeObjectURL(url));
    photoURLs = [];

    photoCount.innerText = uploadedPhotos.length + " photos selected";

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

        // Try to match vegetable name from file name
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


/* ================= CANCEL PHOTOS ================= */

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


/* ================= FIND VEGETABLE RECIPES ================= */

function findRecipe() {

    if (uploadedPhotos.length === 0) {
        alert("Please upload vegetable photos first!");
        return;
    }

    const selects = document.querySelectorAll(".vegetable-select");

    const missing = Array.from(selects).some(select => !select.value);

    if (missing) {
        alert("Please select a vegetable for every uploaded photo!");
        return;
    }

    const result = document.getElementById("recipeResult");

    result.innerHTML = "<h2 class='recipe-heading'>Your Vegetable Recipes</h2>";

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


/* ================= SHOW POPULAR RECIPE ================= */

function showPopularRecipe(type) {

    const recipe = popularRecipes[type];

    if (!recipe) {
        alert("Recipe not found!");
        return;
    }

    const result = document.getElementById("popularResult");

    result.innerHTML = `
        <div class="result-card">

            <h2>🍽️ ${recipe.name}</h2>

            <p><strong>⏰ Cooking Time:</strong> ${recipe.time}</p>

            <div class="recipe-details">
                <h3>🥕 Ingredients</h3>
                <p>${recipe.ingredients}</p>
            </div>

            <div class="recipe-details">
                <h3>👩‍🍳 Preparation</h3>
                <p>${recipe.steps}</p>
            </div>

        </div>
    `;

    result.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* ================= CONTACT FORM ================= */

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    document.getElementById("contactMessage").innerText =
        "Thank you! Your message has been submitted successfully.";

    this.reset();
});
