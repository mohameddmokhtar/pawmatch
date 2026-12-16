// =========================================================
// PawMatch — Breed Explorer (breeds.js)
// Owner: Mohamed Mokhtar — ID 16008281
// Live API: Dog CEO (https://dog.ceo/dog-api/) — free, no API key
//   1) https://dog.ceo/api/breeds/list/all                 -> list of all breeds
//   2) https://dog.ceo/api/breed/{breed}/images/random/{n} -> n random photos
// =========================================================


// ---------- STEP 1: SELECT the elements we need ----------
const breedInput    = document.querySelector("#breed-input");    // breed text box
const countInput    = document.querySelector("#count-input");    // number-of-photos box
const breedList     = document.querySelector("#breed-list");     // suggestions list (datalist)
const breedError    = document.querySelector("#breed-error");    // red text under breed box
const countError    = document.querySelector("#count-error");    // red text under number box
const searchBtn     = document.querySelector("#search-btn");     // "Show photos" button
const randomBtn     = document.querySelector("#random-btn");     // "Surprise me" button
const statusMessage = document.querySelector("#status-message"); // loading / error / success box
const results       = document.querySelector("#results");        // where photo cards go
const resultsTitle  = document.querySelector("#results-title");  // "Photos" heading

// An empty array. It will hold every breed name we get from the API.
let allBreeds = [];


// ---------- STEP 2: Load the list of breeds when the page opens ----------
// "async" means this function is allowed to wait (await) for the API.
async function loadBreeds() {
  // try = run this code; if anything fails, jump to catch
  try {
    // Ask the API for all breeds and WAIT for the answer
    const response = await fetch("https://dog.ceo/api/breeds/list/all");
    // Read the answer as JSON and WAIT again -> data is now a JavaScript object
    const data = await response.json();

    // data.message looks like { "beagle": [], "husky": [], ... }
    // Object.keys() takes only the names -> ["beagle", "husky", ...]
    allBreeds = Object.keys(data.message);

    // forEach runs once for every breed in the array (Lab 9)
    allBreeds.forEach(function (breed) {
      const option = document.createElement("option"); // make a new <option> tag
      option.value = breed;                             // its value is the breed name
      breedList.appendChild(option);                    // put it inside the <datalist>
    });
  } catch (error) {
    // No internet or the API is down: tell the user, but the page still works
    showMessage("Could not load the breed list. Check your internet connection.", "error");
  }
}


// ---------- STEP 3: A helper that shows a coloured message ----------
// text = what to say, type = "error" or "success"
function showMessage(text, type) {
  statusMessage.textContent = text;                       // put the words in the box
  statusMessage.className = "message " + type;            // set colour: red or green
  // className replaced all classes, so "hidden" is gone and the box is visible
}


// ---------- STEP 4: Check the user's input (validation) ----------
// Returns true if everything is OK, false if something is wrong.
function validateInputs(breed, count) {
  let isValid = true;          // assume OK until we find a problem

  // Clear old errors first
  breedError.textContent = "";
  countError.textContent = "";
  breedInput.classList.remove("input-error");
  countInput.classList.remove("input-error");

  // Rule 1: breed box must not be empty
  if (breed === "") {
    breedError.textContent = "Please type a breed name.";
    breedInput.classList.add("input-error");   // red border
    isValid = false;
  }
  // Rule 2: breed must be in the API's list (only if the list loaded)
  else if (allBreeds.length > 0 && !allBreeds.includes(breed)) {
    breedError.textContent = "\"" + breed + "\" is not a known breed. Pick one from the suggestions.";
    breedInput.classList.add("input-error");
    isValid = false;
  }

  // Rule 3: count must be a whole number from 1 to 6
  if (isNaN(count) || count < 1 || count > 6 || !Number.isInteger(count)) {
    countError.textContent = "Enter a whole number between 1 and 6.";
    countInput.classList.add("input-error");
    isValid = false;
  }

  return isValid;
}


// ---------- STEP 5: Fetch photos from the API and show them ----------
async function showPhotos(breed, count) {
  // Remove old photos and show a loading message while we wait
  results.textContent = "";
  showMessage("Loading photos of " + breed + "...", "success");

  try {
    // Build the URL with the breed and count, e.g. .../breed/husky/images/random/3
    const url = "https://dog.ceo/api/breed/" + breed + "/images/random/" + count;
    const response = await fetch(url);       // wait for the API
    const data = await response.json();      // wait to read the JSON

    // The API answers { "status": "error" } if the breed does not exist
    if (data.status !== "success") {
      showMessage("The API could not find \"" + breed + "\". Try another breed.", "error");
      return;   // stop here
    }

    // data.message is an ARRAY of photo URLs. Make one card per photo.
    data.message.forEach(function (photoUrl) {
      const card = document.createElement("div");   // new <div>
      card.className = "card dog-card";             // style it as a card

      const img = document.createElement("img");    // new <img>
      img.src = photoUrl;                           // the photo from the API
      img.alt = "Photo of a " + breed;              // text for screen readers

      const badge = document.createElement("span"); // new <span> for the breed name
      badge.className = "badge";
      badge.textContent = breed;

      card.appendChild(img);      // put the image in the card
      card.appendChild(badge);    // put the name under it
      results.appendChild(card);  // put the card on the page
    });

    // Update the heading and the status message
    resultsTitle.textContent = "Photos of " + breed;
    showMessage("Found " + data.message.length + " photo(s) of " + breed + ".", "success");

  } catch (error) {
    // fetch fails completely when there is no internet
    showMessage("Network error: could not reach the Dog CEO API.", "error");
  }
}


// ---------- STEP 6: LISTEN for clicks ----------

// "Show photos" button
searchBtn.addEventListener("click", function () {
  // .trim() removes spaces at the start/end, .toLowerCase() turns "Husky" into "husky"
  const breed = breedInput.value.trim().toLowerCase();
  // Number() turns the text "3" into the number 3
  const count = Number(countInput.value);

  // Only call the API if the inputs are valid
  if (validateInputs(breed, count)) {
    showPhotos(breed, count);
  }
});

// "Surprise me" button: picks a random breed from the list
randomBtn.addEventListener("click", function () {
  if (allBreeds.length === 0) {
    showMessage("The breed list is not loaded yet. Please wait or check your internet.", "error");
    return;
  }
  // Math.random() gives 0–0.99, times the list length, rounded down = a random position
  const randomIndex = Math.floor(Math.random() * allBreeds.length);
  const breed = allBreeds[randomIndex];
  breedInput.value = breed;               // show the chosen breed in the box
  const count = Number(countInput.value);
  if (validateInputs(breed, count)) {
    showPhotos(breed, count);
  }
});

// Pressing Enter inside the breed box acts like clicking "Show photos"
breedInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});


// ---------- STEP 7: Run when the page opens ----------
loadBreeds();
