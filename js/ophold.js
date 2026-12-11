let url = window.location.href;
let urlObject = new URL(url);
let chosenPlan = urlObject.searchParams.get("ophold");

// DOM elementer

let elementSilver = document.querySelector("#silver");

let elementDiamond = document.querySelector("#diamond");

let elementGold = document.querySelector("#gold");



elementSilver.style.display = "none";
elementDiamond.style.display = "none";
elementGold.style.display = "none";


if (chosenPlan == elementSilver.id) {
    elementSilver.style.display = "grid";
}
else if (chosenPlan == elementDiamond.id) {
    elementDiamond.style.display = "grid";
}
else if (chosenPlan == elementGold.id) {
    elementGold.style.display = "grid";
}
else {
    window.location.href = "ophold.html"
}
