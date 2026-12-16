// =========================================================
// PawMatch — Care Cost Calculator (cost.js)
// Owner: Youssef Yasser
// Reads the user's choices, checks them, and calculates the
// monthly and yearly cost of a pet in Egyptian pounds (EGP).
// =========================================================


// ---------- STEP 1: Prices (const because they never change) ----------
// Monthly food cost for "standard" food, by pet size
const FOOD_PRICES = {
  small: 800,
  medium: 1500,
  large: 2500
};

// Food quality changes the food price: economy is cheaper, premium dearer
const QUALITY_MULTIPLIER = {
  economy: 0.8,    // 80% of standard
  standard: 1,     // 100%
  premium: 1.5     // 150%
};

const VET_VISIT_PRICE = 600;   // one vet visit
const GROOMING_PRICE  = 400;   // per month
const TOYS_PRICE      = 200;   // per month


// ---------- STEP 2: SELECT the elements ----------
const foodSelect    = document.querySelector("#food-select");
const visitsInput   = document.querySelector("#visits-input");
const groomingCheck = document.querySelector("#grooming-check");
const toysCheck     = document.querySelector("#toys-check");
const calcBtn       = document.querySelector("#calc-btn");
const clearBtn      = document.querySelector("#clear-btn");
const calcMessage   = document.querySelector("#calc-message");
const resultBox     = document.querySelector("#result-box");
const sizeError     = document.querySelector("#size-error");
const visitsError   = document.querySelector("#visits-error");

// querySelectorAll gets ALL three size radio buttons as a list
const sizeRadios    = document.querySelectorAll('input[name="size"]');


// ---------- STEP 3: Helper to show money nicely, e.g. 1500 -> "1,500 EGP" ----------
function money(amount) {
  // Math.round removes decimals; toLocaleString adds the commas
  return Math.round(amount).toLocaleString("en-US") + " EGP";
}


// ---------- STEP 4: Find which size radio is ticked ----------
function getSelectedSize() {
  let selected = "";   // stays "" if nothing is ticked
  // forEach goes through the 3 radio buttons; the checked one gives its value
  sizeRadios.forEach(function (radio) {
    if (radio.checked) {
      selected = radio.value;   // "small", "medium" or "large"
    }
  });
  return selected;
}


// ---------- STEP 5: LISTEN for "Calculate cost" ----------
calcBtn.addEventListener("click", function () {
  const size = getSelectedSize();
  const quality = foodSelect.value;
  const visits = Number(visitsInput.value);
  let isValid = true;

  // Clear old errors
  sizeError.textContent = "";
  visitsError.textContent = "";
  visitsInput.classList.remove("input-error");

  // Rule 1: a size must be chosen
  if (size === "") {
    sizeError.textContent = "Please choose your pet's size.";
    isValid = false;
  }

  // Rule 2: visits must be filled in, a whole number, from 0 to 12
  if (visitsInput.value === "" || !Number.isInteger(visits) || visits < 0 || visits > 12) {
    visitsError.textContent = "Enter a whole number of visits from 0 to 12.";
    visitsInput.classList.add("input-error");
    isValid = false;
  }

  // If something is wrong: show an error, hide old results, stop
  if (!isValid) {
    calcMessage.textContent = "Please fix the errors above.";
    calcMessage.className = "message error";
    resultBox.classList.add("hidden");
    return;
  }

  // ----- The calculation -----
  // Food: size price x quality multiplier
  const foodCost = FOOD_PRICES[size] * QUALITY_MULTIPLIER[quality];

  // Vet: yearly visits x price, divided by 12 to get the monthly share
  const vetCost = (visits * VET_VISIT_PRICE) / 12;

  // Extras: start at 0 and add each ticked box
  let extrasCost = 0;
  if (groomingCheck.checked) {
    extrasCost = extrasCost + GROOMING_PRICE;
  }
  if (toysCheck.checked) {
    extrasCost = extrasCost + TOYS_PRICE;
  }

  const monthTotal = foodCost + vetCost + extrasCost;
  const yearTotal = monthTotal * 12;

  // ----- Show the results on the page -----
  document.querySelector("#food-cost").textContent   = money(foodCost);
  document.querySelector("#vet-cost").textContent    = money(vetCost);
  document.querySelector("#extras-cost").textContent = money(extrasCost);
  document.querySelector("#month-total").textContent = money(monthTotal);
  document.querySelector("#year-total").textContent  = money(yearTotal);

  resultBox.classList.remove("hidden");    // show the result box
  calcMessage.textContent = "Estimate ready for a " + size + " pet with " + quality + " food.";
  calcMessage.className = "message success";
});


// ---------- STEP 6: LISTEN for "Reset" ----------
clearBtn.addEventListener("click", function () {
  sizeRadios.forEach(function (radio) {
    radio.checked = false;          // untick every size
  });
  foodSelect.value = "standard";
  visitsInput.value = 2;
  groomingCheck.checked = false;
  toysCheck.checked = false;
  sizeError.textContent = "";
  visitsError.textContent = "";
  visitsInput.classList.remove("input-error");
  resultBox.classList.add("hidden");
  calcMessage.className = "message hidden";
});
