/* VEGETABLE RECIPES */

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


/* PAGE CHANGE */

function showPage(pageId) {

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("mainWebsite").classList.add("hidden");

    document.getElementById(pageId).classList.remove("hidden");
}


/* SHOW / HIDE PASSWORD */

function togglePassword() {

    const passwordInput = document.getElementById("loginPassword");
    const toggleButton = document.querySelector(".password-toggle");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.innerText = "Hide";
    } else {
        passwordInput.type = "password";
        toggleButton.innerText = "Show";
    }
}


/* REMEMBER EMAIL */

const rememberedEmail = localStorage.getItem("rememberedEmail");

if (rememberedEmail) {
    document.getElementById("loginEmail").value = rememberedEmail;
    document.getElementById("rememberMe").checked = true;
}


/* FORGOT PASSWORD */

function forgotPassword(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();

    if (!email) {
        alert("Please enter your email address first.");
        return;
    }

    const user = JSON.parse(localStorage.getItem("smartRecipeUser"));

    if (user && user.email === email) {
        alert("Your account was found. Please enter the password you created during Sign Up.");
    } else {
        alert("Account not found. Please create a new account first.");
    }
}


/* SOCIAL LOGIN BUTTONS */

function socialLogin(platform) {
    alert(platform + " login is not connected yet. Please use your email and password.");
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

    document.getElementById("loginEmail").value = email;
});


/* SIGN IN */

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const user = JSON.parse(localStorage.getItem("smartRecipeUser"));

    if (user && user.email === email && user.password === password) {

        if (document.getElementById("rememberMe").checked) {
            localStorage.setItem("rememberedEmail", email);
        } else {
            localStorage.removeItem("rememberedEmail");
        }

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


/* FIND RECIPES */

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
        "<h2 class='recipe-heading'>Your Vegetable Recipes</h2>";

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
        ingredients.textContent =
            "Ingredients: " + recipe.ingredients;

        const time = document.createElement("p");
        time.textContent =
            "Cooking Time: " + recipe.time;

        const viewButton = document.createElement("button");
        viewButton.className = "view-btn";
        viewButton.textContent = "View Recipe";

        const details = document.createElement("div");
        details.className = "recipe-details hidden";

        const preparation = document.createElement("p");
        preparation.textContent =
            "Preparation: " + recipe.steps;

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


/* POPULAR RECIPES */

const popularRecipes = {

    salad: [
        "Vegetable Salad",
        "Cucumber, Tomato, Carrot, Lemon",
        "Cut all vegetables, mix with lemon juice and salt."
    ],

    soup: [
        "Vegetable Soup",
        "Carrot, Tomato, Onion, Water, Salt",
        "Boil vegetables, add seasoning and cook until soft."
    ],

    bowl: [
        "Healthy Bowl",
        "Mixed Vegetables, Rice, Lemon",
        "Cook vegetables and serve with rice."
    ],

    pasta: [
        "Vegetable Pasta",
        "Pasta, Tomato, Onion, Capsicum",
        "Boil pasta, prepare vegetable sauce and mix."
    ],

    potato: [
        "Potato Sabzi",
        "Potato, Oil, Salt, Turmeric",
        "Cook potatoes with spices until soft."
    ],

    fresh: [
        "Fresh Salad",
        "Cucumber, Tomato, Carrot, Lemon",
        "Chop vegetables and mix with lemon and salt."
    ],

    carrot: [
        "Carrot Sabzi",
        "Carrot, Cumin, Oil, Salt",
        "Cook carrots with cumin and spices."
    ],

    spinach: [
        "Palak Sabzi",
        "Spinach, Garlic, Oil, Salt",
        "Cook spinach with garlic and salt."
    ]

};


function showPopularRecipe(type) {

    const recipe = popularRecipes[type];

    document.getElementById("popularResult").innerHTML = `
        <div class="result-card">
            <h2>${recipe[0]}</h2>
            <p><b>Ingredients:</b> ${recipe[1]}</p>
            <p><b>Preparation:</b> ${recipe[2]}</p>
        </div>
    `;

    document.getElementById("popularResult")
        .scrollIntoView({ behavior: "smooth" });
}


/* CONTACT */

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    document.getElementById("contactMessage").innerText =
        "Thank you! Your message has been submitted successfully.";

    this.reset();
});
