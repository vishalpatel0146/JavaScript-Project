/* RailConnect journey search: selected canonical station codes are passed to the backend. */
function initTrainSearch() {
  const form = document.getElementById("trainSearchForm");
  const fromInput = document.getElementById("fromStation");
  const toInput = document.getElementById("toStation");
  const fromCode = document.getElementById("fromStationCode");
  const toCode = document.getElementById("toStationCode");
  const dateInput = document.getElementById("journeyDate");
  const message = document.getElementById("searchMessage");
  const swapButton = document.getElementById("swapStations");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;
  if (!dateInput.value) dateInput.value = localToday;
  [fromInput, toInput].forEach((input, index) => input.addEventListener("input", () => {
    (index === 0 ? fromCode : toCode).value = "";
  }));
  swapButton.addEventListener("click", () => {
    [fromInput.value, toInput.value] = [toInput.value, fromInput.value];
    [fromCode.value, toCode.value] = [toCode.value, fromCode.value];
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.className = "search-message";
    if (!fromInput.value.trim() || !toInput.value.trim() || !dateInput.value) {
      message.textContent = "Please enter both stations and choose a journey date.";
      message.classList.add("error"); return;
    }
    if (!fromCode.value || !toCode.value) {
      message.textContent = "Please choose both stations from the suggestions so RailConnect can use the correct station codes.";
      message.classList.add("error"); return;
    }
    if (fromCode.value === toCode.value) {
      message.textContent = "From and To stations should be different.";
      message.classList.add("error"); return;
    }
    const params = new URLSearchParams({ from: fromInput.value.trim(), to: toInput.value.trim(), fromCode: fromCode.value, toCode: toCode.value, date: dateInput.value });
    window.location.href = `pages/train-search.html?${params.toString()}`;
  });
}
