
const vegetables = [
  {
    name:"Tomato", emoji:"🍅",
    image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",
    description:"Fresh and juicy"
  },
  {
    name:"Potato", emoji:"🥔",
    image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500",
    description:"Versatile vegetable"
  },
  {
    name:"Carrot", emoji:"🥕",
    image:"https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500",
    description:"Rich in goodness"
  },
  {
    name:"Broccoli", emoji:"🥦",
    image:"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500",
    description:"Healthy and green"
  },
  {
    name:"Onion", emoji:"🧅",
    image:"https://images.unsplash.com/photo-1508747703725-719777637510?w=500",
    description:"Perfect flavour"
  },
  {
    name:"Spinach", emoji:"🥬",
    image:"https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500",
    description:"Fresh leafy greens"
  },
  {
    name:"Cauliflower", emoji:"🥦",
    image:"https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500",
    description:"Delicious and fresh"
  },
  {
    name:"Capsicum", emoji:"🫑",
    image:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500",
    description:"Colourful and crunchy"
  },
  {
    name:"Cucumber", emoji:"🥒",
    image:"https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500",
    description:"Cool and refreshing"
  },
  {
    name:"Eggplant", emoji:"🍆",
    image:"https://images.unsplash.com/photo-1655727733568-efb5c8b7a5f0?w=500",
    description:"Rich and flavourful"
  },
  {
    name:"Mushroom", emoji:"🍄",
    image:"https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=500",
    description:"Delicious and earthy"
  },
  {
    name:"Peas", emoji:"🫛",
    image:"https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=500",
    description:"Small and nutritious"
  }
];

const recipes = [
  {
    id:1, name:"Tomato Paneer Curry", vegetable:"Tomato",
    time:"25 min", difficulty:"Easy",
    image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
    ingredients:["3 fresh tomatoes","150g paneer","1 onion","1 tsp ginger garlic paste","Spices","Fresh cream"],
    steps:["Chop tomatoes and onions.","Heat oil and saute onions.","Add ginger garlic paste and spices.","Add tomato puree and cook well.","Add paneer cubes and cream.","Cook for 5 minutes and serve hot."]
  },
  {
    id:2, name:"Crispy Potato Masala", vegetable:"Potato",
    time:"30 min", difficulty:"Easy",
    image:"https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=700",
    ingredients:["3 potatoes","1 onion","Turmeric","Red chilli powder","Coriander","Salt"],
    steps:["Boil and cut potatoes.","Heat oil in a pan.","Add onions and spices.","Add potato pieces.","Mix and cook until crispy.","Garnish with coriander."]
  },
  {
    id:3, name:"Carrot Halwa", vegetable:"Carrot",
    time:"40 min", difficulty:"Medium",
    image:"https://images.unsplash.com/photo-1605197161470-5d4b5c4d6e1b?w=700",
    ingredients:["4 grated carrots","500ml milk","Sugar","Ghee","Cardamom","Cashews"],
    steps:["Grate fresh carrots.","Heat ghee and cook carrots.","Add milk and simmer.","Add sugar and cardamom.","Cook until thick.","Garnish with cashews."]
  },
  {
    id:4, name:"Broccoli Stir Fry", vegetable:"Broccoli",
    time:"15 min", difficulty:"Easy",
    image:"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700",
    ingredients:["1 broccoli","Garlic","Olive oil","Black pepper","Salt","Lemon juice"],
    steps:["Cut broccoli into florets.","Heat olive oil.","Add chopped garlic.","Add broccoli and stir fry.","Season with salt and pepper.","Finish with lemon juice."]
  },
  {
    id:5, name:"Onion Pakora", vegetable:"Onion",
    time:"20 min", difficulty:"Easy",
    image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
    ingredients:["2 onions","1 cup gram flour","Green chillies","Carom seeds","Salt","Oil"],
    steps:["Slice onions thinly.","Mix gram flour and spices.","Add onions and mix.","Heat oil in a pan.","Drop small portions into hot oil.","Fry until golden and crispy."]
  },
  {
    id:6, name:"Palak Paneer", vegetable:"Spinach",
    time:"30 min", difficulty:"Medium",
    image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700",
    ingredients:["2 cups spinach","150g paneer","1 onion","Tomatoes","Ginger garlic","Spices"],
    steps:["Wash and blanch spinach.","Blend into a smooth puree.","Saute onions and tomatoes.","Add spices and spinach puree.","Add paneer cubes.","Simmer and serve."]
  },
  {
    id:7, name:"Gobi Manchurian", vegetable:"Cauliflower",
    time:"35 min", difficulty:"Medium",
    image:"https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=700",
    ingredients:["1 cauliflower","Corn flour","All purpose flour","Garlic","Soy sauce","Capsicum"],
    steps:["Cut cauliflower into florets.","Prepare flour batter.","Coat florets and fry.","Saute garlic and capsicum.","Add sauces.","Mix fried cauliflower with sauce."]
  },
  {
    id:8, name:"Stuffed Capsicum", vegetable:"Capsicum",
    time:"35 min", difficulty:"Medium",
    image:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=700",
    ingredients:["3 capsicums","Boiled potatoes","Peas","Spices","Coriander","Oil"],
    steps:["Cut the tops of capsicums.","Prepare potato and pea filling.","Add spices and coriander.","Stuff capsicums.","Cook in a covered pan.","Serve warm."]
  },
  {
    id:9, name:"Fresh Cucumber Salad", vegetable:"Cucumber",
    time:"10 min", difficulty:"Easy",
    image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    ingredients:["2 cucumbers","1 tomato","1 onion","Lemon juice","Black pepper","Salt"],
    steps:["Wash all vegetables.","Cut into small pieces.","Mix cucumber, tomato and onion.","Add lemon juice.","Season with salt and pepper.","Serve fresh."]
  },
  {
    id:10, name:"Baingan Bharta", vegetable:"Eggplant",
    time:"35 min", difficulty:"Medium",
    image:"https://images.unsplash.com/photo-1655727733568-efb5c8b7a5f0?w=700",
    ingredients:["2 eggplants","2 tomatoes","1 onion","Garlic","Green chilli","Spices"],
    steps:["Roast eggplants until soft.","Peel and mash them.","Saute onions and garlic.","Add tomatoes and spices.","Add mashed eggplant.","Cook well and garnish."]
  },
  {
    id:11, name:"Mushroom Masala", vegetable:"Mushroom",
    time:"25 min", difficulty:"Easy",
    image:"https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=700",
    ingredients:["200g mushrooms","1 onion","2 tomatoes","Ginger garlic","Spices","Coriander"],
    steps:["Clean and slice mushrooms.","Saute onion in oil.","Add ginger garlic paste.","Add tomato puree and spices.","Add mushrooms.","Cook until tender."]
  },
  {
    id:12, name:"Green Peas Pulao", vegetable:"Peas",
    time:"25 min", difficulty:"Easy",
    image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
    ingredients:["1 cup rice","1 cup green peas","Onion","Cumin","Garam masala","Salt"],
    steps:["Wash and soak rice.","Heat oil and add cumin.","Add onions and peas.","Add spices and rice.","Add water and cook.","Serve with raita."]
  }
];

// AUTHENTICATION

function getUsers() {
  return JSON.parse(localStorage.getItem("vv_users") || "[]");
}

function showAuth(type) {
  document.getElementById("loginForm").classList.toggle("hidden",type !== "login");
  document.getElementById("signupForm").classList.toggle("hidden",type !== "signup");
  document.getElementById("loginTab").classList.toggle("active",type === "login");
  document.getElementById("signupTab").classList.toggle("active",type === "signup");
  document.getElementById("authMessage").textContent = "";
}

function signup(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;

  const users = getUsers();

  if(users.some(user => user.email === email)) {
    document.getElementById("authMessage").textContent =
      "This email is already registered!";
    return;
  }

  users.push({name,email,password});
  localStorage.setItem("vv_users",JSON.stringify(users));

  document.getElementById("authMessage").style.color = "green";
  document.getElementById("authMessage").textContent =
    "Account created successfully! Please login.";

  document.querySelector("#signupForm form").reset();
  setTimeout(() => showAuth("login"),1200);
}

function login(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const user = getUsers().find(
    item => item.email === email && item.password === password
  );

  if(!user) {
    document.getElementById("authMessage").textContent =
      "Invalid email or password!";
    return;
  }

  localStorage.setItem("vv_currentUser",JSON.stringify({
    name:user.name,
    email:user.email
  }));

  openApp(user.name);
}

function openApp(name) {
  document.getElementById("authPage").classList.add("hidden");
  document.getElementById("appPage").classList.remove("hidden");

  document.getElementById("welcomeName").textContent =
    "Hello, " + name + "! 👋";
  document.getElementById("profileName").textContent = name;

  renderHome();
}

function logout() {
  localStorage.removeItem("vv_currentUser");
  document.getElementById("appPage").classList.add("hidden");
  document.getElementById("authPage").classList.remove("hidden");
  document.getElementById("loginEmail").value = "";
  document.getElementById("loginPassword").value = "";
}

// NAVIGATION

const sections = [
  "homeSection",
  "vegetablesSection",
  "recipesSection",
  "selectedSection",
  "favoritesSection"
];

function navigate(page,button) {
  sections.forEach(id =>
    document.getElementById(id).classList.add("hidden")
  );

  const sectionMap = {
    home:"homeSection",
    vegetables:"vegetablesSection",
    recipes:"recipesSection",
    selected:"selectedSection",
    favorites:"favoritesSection"
  };

  document.getElementById(sectionMap[page]).classList.remove("hidden");

  document.querySelectorAll(".nav").forEach(nav =>
    nav.classList.remove("active")
  );

  if(button) button.classList.add("active");

  if(page === "vegetables") renderVegetables();
  if(page === "recipes") renderRecipes();
  if(page === "favorites") renderFavorites();

  window.scrollTo({top:0,behavior:"smooth"});
}

// VEGETABLES

function renderHome() {
  renderVegetableCards("homeVegetables",6);
  document.getElementById("homeRecipes").innerHTML =
    recipes.slice(0,3).map(recipeCard).join("");
}

function
