const recipes = {
    tomato: {
        name: "Tomato Curry",
        ingredients: "Tomato, Onion, Oil, Salt, Spices",
        time: "20 Minutes",
        steps: "Chop tomatoes and onions. Heat oil, add spices and cook until soft."
    },

    potato: {
        name: "Potato Sabzi",
        ingredients: "Potato, Oil, Salt, Turmeric, Chilli",
        time: "25 Minutes",
        steps: "Cut potatoes. Heat oil, add spices and cook until soft."
    },

    onion: {
        name: "Onion Masala",
        ingredients: "Onion, Tomato, Oil, Salt, Spices",
        time: "15 Minutes",
        steps: "Cook onions with oil and spices. Add tomatoes and cook well."
    },

    carrot: {
        name: "Carrot Sabzi",
        ingredients: "Carrot, Oil, Salt, Cumin",
        time: "20 Minutes",
        steps: "Cut carrots, add cumin and cook until soft."
    },

    spinach: {
        name: "Palak Sabzi",
        ingredients: "Spinach, Garlic, Oil, Salt",
        time: "20 Minutes",
        steps: "Wash spinach, chop it and cook with garlic and salt."
    },

    capsicum: {
        name: "Capsicum Sabzi",
        ingredients: "Capsicum, Onion, Oil, Salt, Spices",
        time: "20 Minutes",
        steps: "Cut capsicum and onion. Cook with spices until soft."
    },

    cabbage: {
        name: "Cabbage Sabzi",
        ingredients: "Cabbage, Onion, Oil, Salt, Turmeric",
        time: "20 Minutes",
        steps: "Chop cabbage and cook with onion and spices."
    },

    cauliflower: {
        name: "Cauliflower Sabzi",
        ingredients: "Cauliflower, Potato, Oil, Salt, Spices",
        time: "25 Minutes",
        steps: "Cut cauliflower and potato. Cook with spices until soft."
    }
};

// PAGE CHANGE

function showPage(pageId) {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("mainWebsite").classList.add("hidden");

    document.getElementById(pageId).classList.remove("hidden");
}

// SIGN UP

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

// SIGN IN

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

// LOGOUT

function logout() {
    showPage("loginPage");
    alert("You have logged out successfully!");
}

// MULTIPLE IMAGE UPLOAD

const imageInput = document.getElementById("vegetableImage");
const previewContainer = document.getElementById("previewContainer");

imageInput.addEventListener("change", function() {

    const files = Array.from(this.files);

    previewContainer.innerHTML = "";
    document.getElementById("recipeResult").innerHTML = "";

    if (files.length > 8) {
        alert("Please select maximum 8 photos only!");
        this.value = "";
        return;
    }

    if (files.some(file => !file.type.startsWith("image/"))) {
        alert("Please select image files only!");
        this.value = "";
        return;
    }

    files.forEach(file => {

        const reader = new FileReader();

        reader.onload = function(e) {

            const item = document.createElement("div");
            item.className = "preview-item";

            const img = document.createElement("img");
            img.src = e.target.result;
            img.alt = "Vegetable preview";

            const name = document.createElement("p");
            name.textContent = file.name;

            item.appendChild(img);
            item.appendChild(name);

            previewContainer.appendChild(item);
        };

        reader.readAsDataURL(file);

    });

});

// FIND RECIPE FROM MULTIPLE PHOTOS

function findRecipe() {

    const files = Array.from(imageInput.files);

    const result = document.getElementById("recipeResult");

    if (files.length === 0) {
        alert("Please upload vegetable photos first!");
        return;
    }

    result.innerHTML = "";

    let found = [];

    files.forEach(file => {

        const fileName = file.name.toLowerCase();

        for (let vegetable in recipes) {

            if (fileName.includes(vegetable)) {

                found.push({
                    ...recipes[vegetable],
                    imageName: file.name
                });

            }

        }

    });

    if (found.length === 0) {

        result.innerHTML = `
            <div class="result-card">
                <h2>Photos Uploaded Successfully!</h2>
                <p>You uploaded ${files.length} photos.</p>
                <p>For this demo, rename your images using vegetable names such as tomato.jpg, potato.jpg, onion.jpg, carrot.jpg, spinach.jpg, capsicum.jpg, cabbage.jpg or cauliflower.jpg.</p>
                <p>Automatic recognition of vegetables from image content requires an AI image recognition service.</p>
            </div>
        `;

        return;
    }

    found.forEach(recipe => {

        result.innerHTML += `
            <div class="result-card">
                <h2>${recipe.name}</h2>
                <p><b>Uploaded Photo:</b> ${recipe.imageName}</p>
                <p><b>Ingredients:</b> ${recipe.ingredients}</p>
                <p><b>Cooking Time:</b> ${recipe.time}</p>
                <p><b>Preparation:</b> ${recipe.steps}</p>
            </div>
        `;

    });

}

// POPULAR RECIPES

const popularRecipes = {

    salad: [
        "Vegetable Salad",
        "Cucumber, Tomato, Carrot, Lemon",
        "Cut vegetables, mix with lemon juice and salt."
    ],

    soup: [
        "Vegetable Soup",
        "Carrot, Tomato, Onion, Water, Salt",
        "Boil vegetables, add seasoning and cook."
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
        "Potato, Oil, Salt, Turmeric, Chilli",
        "Cook potatoes with spices until soft."
    ],

    fresh: [
        "Fresh Salad",
        "Cucumber, Tomato, Carrot, Lemon",
        "Chop all vegetables and mix with lemon and salt."
    ],

    carrot: [
        "Carrot Recipe",
        "Carrot, Cumin, Oil, Salt",
        "Cook chopped carrots with cumin and spices."
    ],

    spinach: [
        "Spinach Recipe",
        "Spinach, Garlic, Oil, Salt",
        "Wash and chop spinach. Cook with garlic and salt."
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

}

// CONTACT

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    document.getElementById("contactMessage").innerText =
        "Thank you! Your message has been submitted successfully.";

    this.reset();

});
