function renderMyMeals(list) {
    const container = $("#MymealsContainer");
    container.empty();

    if (!list || list.length === 0) {
        container.html("<h2>הרשימה ריקה. הוסף ארוחות!</h2>");
        return;
    }

    list.forEach(meal => {
        const card = `
            <div class="meal-card" data-id="${meal.id}">
                <h3>${meal.name}</h3>
                <img src="${meal.image}" width="200">
                <p>${meal.category} | ${meal.area}</p>

                <button class="delete-meal-btn" data-id="${meal.id}">
                    Delete
                </button>
            </div>
        `;
        container.append(card);
        // ❗ מחבר כפתור מחיקה לפעולה בפועל
        $(".delete-meal-btn").off("click").on("click", function () {
            const id = $(this).data("id");

            // שולח בקשת מחיקה לשרת
            DeleteFromServer(id);

            // 🔥 מוחק מהמסך בלי רענון
            myMealsList = myMealsList.filter(m => m.id != id);
            renderMyMeals(myMealsList);
            showMessage("Meal deleted successfully!");

        });

    });
}
