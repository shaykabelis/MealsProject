let mealsList = [];

$(document).ready(function () {
    attachEventHandlers();
});


function attachEventHandlers() {
    $("#loadMealsBtn").on("click", onLoadMealsClick);

    $("#goToMyMealsBtn").click(function () {
        window.location.href = "MyMeals.html";
    });


    $(document).on("click", ".add-to-cart-btn", onAddToCartClick);
}

function onLoadMealsClick() {
    loadMealsFromFile();
}

function onAddToCartClick() {
    const index = $(this).data("index");
    const meal = mealsList[index];

    if (!meal) {
        console.error("Meal not found for index:", index);
        return;
    }

    console.log("ADD TO CART CLICKED:", meal);

    // כאן אתה תכתוב את AJAX לשרת
    addMealToCartOnServer(meal)
}


function loadMealsFromFile() {

    const jsonPath = "../Data/MealsDataBase.json";

    $.getJSON(jsonPath)
        .done(onMealsLoadSuccess)
        .fail(onMealsLoadError);
}

function onMealsLoadSuccess(data) {
    mealsList = data.meals;
    renderMeals(mealsList);
}

function onMealsLoadError(jqXHR, textStatus, errorThrown) {
    console.error("Error loading meals:", textStatus, errorThrown);
    alert("Error loading meals. Please try again.");
}

// -----------------------------
//  Rendering logic
// -----------------------------
function renderMeals(meals) {
    const $container = $("#mealsContainer");

    clearMealsContainer($container);

    meals.forEach((meal, index) => {
        const cardHtml = createMealCard(meal, index);
        $container.append(cardHtml);
    });
}

function clearMealsContainer($container) {
    $container.empty();
}

// בונה כרטיס HTML למנה אחת
function createMealCard(meal, index) {

    // הגנה — אם אין מערך של מצרכים
    let ingredientsHtml = "";
    if (Array.isArray(meal.ingredients)) {
        ingredientsHtml = meal.ingredients
            .filter(i => i && i.trim() !== "") // מסנן null / ריקים
            .map(i => `<li>${i}</li>`)
            .join("");
    }

    // הגנה על שדות חסרים
    const img = meal.strMealThumb || "https://via.placeholder.com/300x200";
    const name = meal.strMeal || "Unknown meal";
    const category = meal.strCategory || "Unknown category";
    const area = meal.strArea || "Unknown area";

    return `
        <div class="meal-card">
            <img src="${img}" alt="${name}" class="meal-img">

            <h2>${name}</h2>
            <p><strong>Category:</strong> ${category}</p>
            <p><strong>Area:</strong> ${area}</p>

            <h3>Ingredients:</h3>
            <ul>
                ${ingredientsHtml}
            </ul>

            <button class="add-to-cart-btn" data-index="${index}">
                ADD TO CART
            </button>
        </div>
    `;
}


