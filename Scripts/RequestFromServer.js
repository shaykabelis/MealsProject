let myMealsList = [];

// ----------------------------
//  Server URL
// ----------------------------
function getServerUrl() {
    const isDev = (location.hostname === "localhost");

    if (isDev) {
        return "https://localhost:7254/";
    } else {
        return "https://proj.ruppin.ac.il/igroup37/test2/tar1/";
    }
}

const server = getServerUrl();

// ----------------------------
//  ADD MEAL TO SERVER
// ----------------------------
function addMealToCartOnServer(meal) {
    const apiRoot = server + "api/Meal";

    // 🔑 תיקון קריטי: שינוי שמות המאפיינים ל-PascalCase
    let DataToSent = {
        // המרת idMeal (מקור JSON) ל-Id (PascalCase) ולוודא שהוא Int
        Id: parseInt(meal.idMeal),
        // המרת strMeal (מקור JSON) ל-Name (PascalCase)
        Name: meal.strMeal,
        Category: meal.strCategory, // strCategory הופך ל-Category
        Area: meal.strArea,
        Image: meal.strMealThumb, // strMealThumb הופך ל-Image
        Video: meal.strYoutube,
        Source: meal.strSource,
        // ⚠️ ודא ש-meal.ingredients מכיל רשימה מסודרת כפי שנדרש בשרת
        Ingredients: meal.ingredients
    };

    // שולח את האובייקט המתוקן
    ajaxCall("POST", apiRoot, JSON.stringify(DataToSent), OnAddSec, OnAddErr);
}
function OnAddSec() {
    showMessage("Meal added successfully!");

}



function OnAddErr() {
    showMessage("Error adding meal");
}



// ----------------------------
//  GET MEALS FROM SERVER
// ----------------------------
function PullListFromServer() {

    const apiRoot = server + "api/Meal";

    ajaxCall("GET", apiRoot, "", OnGetSec, OnGetErr);
}

function OnGetSec(list) {
    myMealsList = list;
    renderMyMeals(myMealsList);
}

function OnGetErr(err) {
    console.log("Error:", err);
}


function DeleteFromServer(id) {

    const api = server + `api/Meal/${id}`;

    ajaxCall("DELETE", api, "", OnDeleteSec, OnDeleteErr);
}

function OnDeleteSec(res) {
    console.log("DELETE RESPONSE:", res);
}



function OnDeleteErr(err) {
    console.log("Error deleting meal:", err);
}

// ----------------------------
//  FILTER (SEARCH)
// ----------------------------
// ----------------------------
//  FILTER (SEARCH) WITH AJAX
// ----------------------------
// קובץ: RequestFromServer.js (עדכון פונקציה)

function FindMeal() {
    let txt = $("#mealsearch").val().trim();

    // ❗ אם שדה ריק → החזרת כלל הארוחות מייד
    if (txt === "") {
        PullListFromServer();
        return;
    }

    const api = server + `api/Meal/name?name=${encodeURIComponent(txt)}`;

    ajaxCall("GET", api, "", OnFindSec, OnFindErr);
}

function OnFindSec(list) {
    renderMyMeals(list);

    if (list.length === 0)
        showMessage("No meals found...");
}

function OnFindErr(err) {
    console.log("Search Error:", err);
    showMessage("⚠ Error searching meals");
}




// קובץ: RequestFromServer.js (בסוף הקובץ, החלף את הבלוק הלקוי)
function showMessage(message) {
    const $msg = $("#messageArea");

    // ניקוי ובחירת סגנון (Class) כפי שמופיע בקוד המרצה
    $msg.removeClass("error");
    if (!message.toLowerCase().includes("added")) {
        $msg.addClass("error");
    }

    // 🔑 הצגת והסתרת ההודעה - החלק הזה צריך להיות בתוך הפונקציה!
    $msg
        .stop(true, true)
        .text(message)
        .fadeIn(250)
        .delay(2500)
        .fadeOut(250);
} // ✅ הפונקציה נסגרת רק כאן.
