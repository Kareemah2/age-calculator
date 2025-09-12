const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");
const btn = document.getElementById("calculate-btn");

const days = document.getElementById("days");
const months = document.getElementById("months");
const years = document.getElementById("years");

const dayError = document.getElementById("day-error");
const monthError = document.getElementById("month-error");
const yearError = document.getElementById("year-error");

const inputs = document.querySelectorAll("input");

function validateInputs() {
  let valid = true;

  // reset errors
  dayError.textContent = "";
  monthError.textContent = "";
  yearError.textContent = "";

  // check empty fields
  if (!day.value) {
    dayError.textContent = "Day is required";
    valid = false;
  }
  if (!month.value) {
    monthError.textContent = "Month is required";
    valid = false;
  }
  if (!year.value) {
    yearError.textContent = "Year is required";
    valid = false;
  }

  if (!valid) return false;

  // convert to numbers
  const dd = parseInt(day.value, 10);
  const mm = parseInt(month.value, 10);
  const yy = parseInt(year.value, 10);

  // ranges
  if (dd < 1 || dd > 31) {
    dayError.textContent = "Invalid day";
    valid = false;
  }
  if (mm < 1 || mm > 12) {
    monthError.textContent = "Invalid month";
    valid = false;
  }
  if (yy > new Date().getFullYear()) {
    yearError.textContent = "Year cannot be in the future";
    valid = false;
  }

  return valid;
}

// calculate the age
function calculateAge() {
  if (!validateInputs()) return;

  const dd = parseInt(day.value, 10);
  const mm = parseInt(month.value, 10) - 1; // months are 0-based
  const yy = parseInt(year.value, 10);

  const today = new Date();
  const dob = new Date(yy, mm, dd);

  let yearsOld = today.getFullYear() - dob.getFullYear();
  let monthsOld = today.getMonth() - dob.getMonth();
  let daysOld = today.getDate() - dob.getDate();

  // adjust negative days
  if (daysOld < 0) {
    monthsOld--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    daysOld += prevMonth.getDate();
  }

  // adjust negative months
  if (monthsOld < 0) {
    yearsOld--;
    monthsOld += 12;
  }

  // show result
  years.textContent = yearsOld;
  months.textContent = monthsOld;
  days.textContent = daysOld;
}

btn.addEventListener("click", calculateAge);

inputs.forEach(input => {
  input.addEventListener("input", () => {
    dayError.textContent = "";
    monthError.textContent = "";
    yearError.textContent = "";
  });
});
