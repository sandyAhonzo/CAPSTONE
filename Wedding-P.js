// Array of wedding planning steps
function calculateBudget() {
  const form = document.getElementById('budget-form');
  const realInputs = form.querySelectorAll('input[type="number"]');

  const minValues = [50000, 150000, 50000]; // Ajoute le reste si tu rajoutes plus de lignes
  const maxValues = [150000, 3500000, 150000];

  let totalMin = 0;
  let totalMax = 0;
  let totalReal = 0;

  minValues.forEach(val => totalMin += val);
  maxValues.forEach(val => totalMax += val);

  realInputs.forEach(input => {
    const val = parseInt(input.value);
    if (!isNaN(val)) totalReal += val;
  });

  document.getElementById('total-min').textContent = totalMin.toLocaleString();
  document.getElementById('total-max').textContent = totalMax.toLocaleString();
  document.getElementById('total-real').textContent = totalReal.toLocaleString();
}
function addEvent() {
  const dateInput = document.getElementById("event-date");
  const descInput = document.getElementById("event-description");
  const eventList = document.getElementById("event-list");

  const date = dateInput.value;
  const description = descInput.value.trim();

  if (date && description) {
    const listItem = document.createElement("li");
    listItem.textContent = ${new Date(date).toLocaleDateString()} - ${description};
    eventList.appendChild(listItem);

    // Clear inputs
    dateInput.value = "";
    descInput.value = "";
  } else {
    alert("Please select a date and write an event description.");
  }
}