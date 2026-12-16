// =========================================================
// PawMatch — Vet Visit Booker (vet.js)
// Owner: Youssef Mohamed — ID 13005454
// Keeps appointments in an ARRAY. Booking adds one (push),
// cancelling removes one (filter), and the list is redrawn (forEach).
// =========================================================


// ---------- STEP 1: SELECT the elements ----------
const petNameInput = document.querySelector("#pet-name");
const petTypeInput = document.querySelector("#pet-type");
const dateInput    = document.querySelector("#visit-date");
const timeInput    = document.querySelector("#visit-time");
const bookBtn      = document.querySelector("#book-btn");
const bookMessage  = document.querySelector("#book-message");
const apptList     = document.querySelector("#appt-list");
const apptCount    = document.querySelector("#appt-count");
const emptyText    = document.querySelector("#empty-text");

// The array that stores every appointment as an object
let appointments = [];

// A counter to give each appointment its own id (1, 2, 3, ...)
let nextId = 1;


// ---------- STEP 2: Work out today's date and the last allowed date ----------

// Turns a Date object into the text format a date box uses: "2026-12-16"
function formatDate(dateObject) {
  const year  = dateObject.getFullYear();
  // getMonth() counts from 0 (January = 0), so we add 1.
  // padStart(2, "0") turns "5" into "05".
  const month = String(dateObject.getMonth() + 1).padStart(2, "0");
  const day   = String(dateObject.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

const today = new Date();                     // right now
const lastDay = new Date();                   // another copy of now...
lastDay.setDate(today.getDate() + 30);        // ...moved 30 days ahead

const todayText   = formatDate(today);        // e.g. "2026-12-16"
const lastDayText = formatDate(lastDay);      // e.g. "2027-01-15"

// Tell the date box which dates it allows (greys out the others in the calendar)
dateInput.min = todayText;
dateInput.max = lastDayText;


// ---------- STEP 3: Helpers for errors and messages ----------
function setError(input, errorId, message) {
  document.querySelector(errorId).textContent = message;
  input.classList.add("input-error");
}

function clearError(input, errorId) {
  document.querySelector(errorId).textContent = "";
  input.classList.remove("input-error");
}

function showMessage(text, type) {
  bookMessage.textContent = text;
  bookMessage.className = "message " + type;   // "message error" or "message success"
}


// ---------- STEP 4: Draw the appointment list on the page ----------
function renderAppointments() {
  apptList.textContent = "";                        // empty the list first
  apptCount.textContent = appointments.length;      // update the (number) in the heading

  // Show "No appointments yet" only when the array is empty
  if (appointments.length === 0) {
    emptyText.classList.remove("hidden");
  } else {
    emptyText.classList.add("hidden");
  }

  // forEach: make one <li> for every appointment in the array
  appointments.forEach(function (appt) {
    const li = document.createElement("li");

    const info = document.createElement("span");
    info.textContent = appt.petName + " (" + appt.petType + ") — " + appt.date + " at " + appt.time;

    const cancelBtn = document.createElement("button");
    cancelBtn.className = "cancel-btn";
    cancelBtn.textContent = "Cancel";

    // Each Cancel button removes ITS OWN appointment, using the id
    cancelBtn.addEventListener("click", function () {
      cancelAppointment(appt.id);
    });

    li.appendChild(info);
    li.appendChild(cancelBtn);
    apptList.appendChild(li);
  });
}


// ---------- STEP 5: Cancel = keep every appointment EXCEPT the one with this id ----------
function cancelAppointment(id) {
  // filter makes a new array of the appointments whose id is NOT the cancelled one
  appointments = appointments.filter(function (appt) {
    return appt.id !== id;
  });
  renderAppointments();
  showMessage("Appointment cancelled.", "success");
}


// ---------- STEP 6: LISTEN for the Book button ----------
bookBtn.addEventListener("click", function () {
  // Read what the user entered
  const petName = petNameInput.value.trim();
  const petType = petTypeInput.value;
  const date    = dateInput.value;     // "" if empty, otherwise "YYYY-MM-DD"
  const time    = timeInput.value;
  let isValid = true;

  // Rule 1: pet name is required
  if (petName === "") {
    setError(petNameInput, "#pet-name-error", "Please enter your pet's name.");
    isValid = false;
  } else {
    clearError(petNameInput, "#pet-name-error");
  }

  // Rule 2: pet type is required
  if (petType === "") {
    setError(petTypeInput, "#pet-type-error", "Please choose a pet type.");
    isValid = false;
  } else {
    clearError(petTypeInput, "#pet-type-error");
  }

  // Rule 3: date is required and must be from today up to 30 days ahead.
  // Dates in "YYYY-MM-DD" text compare correctly with < and >.
  if (date === "") {
    setError(dateInput, "#date-error", "Please choose a date.");
    isValid = false;
  } else if (date < todayText) {
    setError(dateInput, "#date-error", "You cannot book a date in the past.");
    isValid = false;
  } else if (date > lastDayText) {
    setError(dateInput, "#date-error", "You can only book up to 30 days ahead.");
    isValid = false;
  } else {
    clearError(dateInput, "#date-error");
  }

  // Rule 4: time slot is required
  if (time === "") {
    setError(timeInput, "#time-error", "Please choose a time slot.");
    isValid = false;
  } else {
    clearError(timeInput, "#time-error");
  }

  // Stop if any rule failed
  if (!isValid) {
    showMessage("Please fix the errors above.", "error");
    return;
  }

  // Rule 5: the slot must be free. find() returns the first match, or undefined.
  const taken = appointments.find(function (appt) {
    return appt.date === date && appt.time === time;
  });
  if (taken) {
    showMessage("Sorry, " + date + " at " + time + " is already booked. Choose another slot.", "error");
    return;
  }

  // All good: add a new appointment object to the array with push()
  appointments.push({
    id: nextId,
    petName: petName,
    petType: petType,
    date: date,
    time: time
  });
  nextId = nextId + 1;   // the next booking gets the next id

  renderAppointments();
  showMessage("Booked! " + petName + " will see the vet on " + date + " at " + time + ".", "success");

  // Empty the form for the next booking
  petNameInput.value = "";
  petTypeInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
});


// ---------- STEP 7: Draw the (empty) list when the page opens ----------
renderAppointments();
