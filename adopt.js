// =========================================================
// PawMatch — Adoption Application (adopt.js)
// Owner: Youssef Essam — ID 16001942
// Checks every form field. Shows red errors for wrong fields,
// or a green confirmation with a reference number when all are OK.
// =========================================================


// ---------- STEP 1: SELECT the elements ----------
const form         = document.querySelector("#adopt-form");    // the whole form
const nameInput    = document.querySelector("#name-input");
const phoneInput   = document.querySelector("#phone-input");
const ageInput     = document.querySelector("#age-input");
const petSelect    = document.querySelector("#pet-select");
const homeSelect   = document.querySelector("#home-select");
const agreeCheck   = document.querySelector("#agree-check");
const confirmation = document.querySelector("#confirmation");  // green box (hidden at first)
const refNumber    = document.querySelector("#ref-number");
const summaryText  = document.querySelector("#summary-text");
const resetBtn     = document.querySelector("#reset-btn");


// ---------- STEP 2: Helpers to show or clear one field's error ----------

// Shows a red message under a field and gives it a red border
function setError(input, errorId, message) {
  document.querySelector(errorId).textContent = message;  // write the message
  input.classList.add("input-error");                       // red border
}

// Removes the red message and the red border
function clearError(input, errorId) {
  document.querySelector(errorId).textContent = "";
  input.classList.remove("input-error");
}


// ---------- STEP 3: Check every field. Returns true only if ALL are OK ----------
function validateForm() {
  let isValid = true;   // we change it to false the moment we find a problem

  // --- Full name: not empty, at least 3 letters ---
  const name = nameInput.value.trim();   // trim removes spaces at both ends
  if (name === "") {
    setError(nameInput, "#name-error", "Please enter your full name.");
    isValid = false;
  } else if (name.length < 3) {
    setError(nameInput, "#name-error", "Name must be at least 3 characters.");
    isValid = false;
  } else {
    clearError(nameInput, "#name-error");
  }

  // --- Phone: exactly 11 digits, starts with 01 ---
  const phone = phoneInput.value.trim();
  if (phone === "") {
    setError(phoneInput, "#phone-error", "Please enter your mobile number.");
    isValid = false;
  } else if (phone.length !== 11 || !phone.startsWith("01") || isNaN(phone)) {
    // isNaN(phone) is true if the text has letters, e.g. "01a12345678"
    setError(phoneInput, "#phone-error", "Enter 11 digits starting with 01, e.g. 01012345678.");
    isValid = false;
  } else {
    clearError(phoneInput, "#phone-error");
  }

  // --- Age: a number from 18 to 100 ---
  const age = Number(ageInput.value);    // text "25" -> number 25
  if (ageInput.value === "") {
    setError(ageInput, "#age-error", "Please enter your age.");
    isValid = false;
  } else if (age < 18 || age > 100) {
    setError(ageInput, "#age-error", "You must be between 18 and 100 to adopt.");
    isValid = false;
  } else {
    clearError(ageInput, "#age-error");
  }

  // --- Pet type: something chosen (the "-- Choose --" option has value "") ---
  if (petSelect.value === "") {
    setError(petSelect, "#pet-error", "Please choose a pet.");
    isValid = false;
  } else {
    clearError(petSelect, "#pet-error");
  }

  // --- Home type ---
  if (homeSelect.value === "") {
    setError(homeSelect, "#home-error", "Please choose your type of home.");
    isValid = false;
  } else {
    clearError(homeSelect, "#home-error");
  }

  // --- Checkbox: .checked is true when ticked ---
  if (!agreeCheck.checked) {
    setError(agreeCheck, "#agree-error", "You must accept the care promise.");
    isValid = false;
  } else {
    clearError(agreeCheck, "#agree-error");
  }

  return isValid;
}


// ---------- STEP 4: LISTEN for the form being submitted ----------
form.addEventListener("submit", function (event) {
  // Stop the browser from reloading the page (the default for forms)
  event.preventDefault();

  // If anything is wrong: hide the confirmation and stop
  if (!validateForm()) {
    confirmation.classList.add("hidden");
    return;
  }

  // Everything is valid: make a reference number like "PM-4821"
  // Math.random() * 9000 gives 0–8999, + 1000 gives 1000–9999
  const ref = "PM-" + Math.floor(1000 + Math.random() * 9000);

  // Fill in the confirmation box
  refNumber.textContent = ref;
  summaryText.textContent =
    nameInput.value.trim() + ", your application to adopt a " +
    petSelect.value.toLowerCase() + " for your " +
    homeSelect.value.toLowerCase() + " was received. We will call " +
    phoneInput.value.trim() + ".";

  // Show the confirmation (remove the "hidden" class)
  confirmation.classList.remove("hidden");
});


// ---------- STEP 5: "Clear form" also removes errors and the confirmation ----------
resetBtn.addEventListener("click", function () {
  // An array of [input, errorId] pairs, so we can clear them all with forEach
  const fields = [
    [nameInput, "#name-error"],
    [phoneInput, "#phone-error"],
    [ageInput, "#age-error"],
    [petSelect, "#pet-error"],
    [homeSelect, "#home-error"],
    [agreeCheck, "#agree-error"]
  ];
  fields.forEach(function (pair) {
    clearError(pair[0], pair[1]);   // pair[0] = input, pair[1] = error id
  });
  confirmation.classList.add("hidden");
});
