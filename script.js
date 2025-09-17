const selectFood = document.getElementById("selectFood");
const content = document.getElementById("content");
const information = document.getElementById("information");
const overlay = document.getElementById("overlay");

// Fetch categories and populate dropdown
fetch(`https://www.themealdb.com/api/json/v1/1/list.php?c=list`)
  .then((response) => response.json())
  .then((data) => {
    data.meals.forEach((item) => {
      const opt = document.createElement("option");
      opt.textContent = item.strCategory;
      opt.value = item.strCategory;
      selectFood.appendChild(opt);
    });

    // Auto-load first category
    if (data.meals.length > 0) {
      selectFood.selectedIndex = 0;
      loadMeals(data.meals[0].strCategory);
    }
  });

//  Fetch meals by category
function loadMeals(category) {
  fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
    .then((response) => response.json())
    .then((data) => {
      content.innerHTML = "";
      data.meals.forEach((meal) => createMealCard(meal));
    });
}

// Create meal card
function createMealCard(meal) {
  const card = document.createElement("div");
  card.className = "card";

  const imgFood = document.createElement("img");
  imgFood.src = meal.strMealThumb;

  const nameFood = document.createElement("h5");
  nameFood.textContent = meal.strMeal;

  card.appendChild(imgFood);
  card.appendChild(nameFood);
  content.appendChild(card);

  card.onclick = () => showMealDetails(meal.idMeal);
}

// Show meal details in popup
function showMealDetails(idMeal) {
  information.innerHTML = ""; // clear old data

  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`)
    .then((response) => response.json())
    .then((data) => {
      const meal = data.meals[0];

      // Title
      const namef = document.createElement("h3");
      namef.textContent = meal.strMeal;
      information.appendChild(namef);

      // Category + Area
      const catag_cant = document.createElement("p");
      catag_cant.textContent = `Category: ${meal.strCategory} • Cuisine: ${meal.strArea}`;
      information.appendChild(catag_cant);

      // Image
      const imag = document.createElement("img");
      imag.src = meal.strMealThumb;
      information.appendChild(imag);

      // Ingredients
      const ingredientTitle = document.createElement("h4");
      ingredientTitle.textContent = "Ingredients:";
      information.appendChild(ingredientTitle);

      for (let i = 1; i <= 20; i++) {
        let ingredient = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];
        if (!ingredient || ingredient.trim() === "") break;

        let p = document.createElement("p");
        p.textContent = `${ingredient} - ${measure}`;
        information.appendChild(p);
      }

      // Instructions
      const instructions = document.createElement("p");
      instructions.textContent = meal.strInstructions;
      information.appendChild(instructions);

      // Close button
      const closeBtn = document.createElement("button");
      closeBtn.textContent = "Close";
      closeBtn.style.marginTop = "10px";
      closeBtn.onclick = hidePopup;
      information.appendChild(closeBtn);
    });

  overlay.style.display = "block";
  information.style.display = "block";
}

// Hide popup
function hidePopup() {
  overlay.style.display = "none";
  information.style.display = "none";
  information.innerHTML = "";
}

//  Change category event
selectFood.addEventListener("change", function () {
  loadMeals(selectFood.value);
});

//  Hide popup when clicking overlay
overlay.onclick = hidePopup;
