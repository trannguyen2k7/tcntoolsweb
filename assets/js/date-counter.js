


const startDate = document.querySelector("#startDate")
const endDate = document.querySelector("#endDate")

const resultElement = document.querySelector("#result");

const startPicker = flatpickr(startDate, {
  dateFormat: "d/m/Y",
  onChange: calculateDays
});

const endPicker = flatpickr(endDate, {
  dateFormat: "d/m/Y",
  onChange: calculateDays
});


function calculateDays() {
  if (!startPicker.selectedDates.length || !endPicker.selectedDates.length) {
    return;
  }
  const start = startPicker.selectedDates[0];
  const end = endPicker.selectedDates[0];
  const difference = end - start;
  const result = Math.round(difference / (1000 * 60 * 60 * 24));
  resultElement.textContent = result;
}







