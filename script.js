const storageKey = "campusCastEvent";
const form = document.querySelector("#eventForm");
const eventName = document.querySelector("#eventName");
const eventDate = document.querySelector("#eventDate");
const eventVenue = document.querySelector("#eventVenue");
const displayGroup = document.querySelector("#displayGroup");
const screenContent = document.querySelector("#screenContent");
const message = document.querySelector("#message");
const eventStatus = document.querySelector("#eventStatus");
const groupSummary = document.querySelector("#groupSummary");
const savedSummary = document.querySelector("#savedSummary");
const preview = document.querySelector(".preview");
const themeButton = document.querySelector("#themeButton");
const sampleButton = document.querySelector("#sampleButton");
const screenCards = document.querySelectorAll(".screen-card");

function updatePreview() {
  document.querySelector("#previewName").textContent =
    eventName.value || "Your event starts here.";
  document.querySelector("#previewVenue").textContent =
    eventVenue.value || "Add a venue to complete your event details.";
  document.querySelector("#previewGroup").textContent =
    displayGroup.value.toUpperCase();
  document.querySelector("#previewContent").textContent =
    screenContent.value.toUpperCase();

  const dateText = eventDate.value
    ? new Date(`${eventDate.value}T00:00:00`).toLocaleDateString()
    : "To be announced";
  document.querySelector("#previewDate").textContent = `Event date: ${dateText}`;
  groupSummary.textContent = displayGroup.value === "All campus displays"
    ? "All"
    : displayGroup.value;

  screenCards.forEach(function (card) {
    card.classList.toggle("selected", card.dataset.group === displayGroup.value);
  });
}

[eventName, eventDate, eventVenue, displayGroup, screenContent].forEach(function (field) {
  field.addEventListener("input", updatePreview);
  field.addEventListener("change", updatePreview);
});

sampleButton.addEventListener("click", function () {
  eventName.value = "Campus Music Night";
  eventDate.value = "2026-12-18";
  eventVenue.value = "Main Auditorium";
  displayGroup.value = "Auditorium";
  screenContent.value = "Event schedule";
  message.textContent = "Sample event added. You can change any detail.";
  updatePreview();
});

themeButton.addEventListener("click", function () {
  const isDark = preview.classList.toggle("dark-preview");
  themeButton.textContent = isDark ? "Switch to light preview" : "Switch to dark preview";
});

screenCards.forEach(function (card) {
  card.addEventListener("click", function () {
    displayGroup.value = card.dataset.group;
    message.textContent = `${card.dataset.group} selected for the preview.`;
    updatePreview();
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const details = {
    name: eventName.value.trim(),
    date: eventDate.value,
    venue: eventVenue.value.trim(),
    group: displayGroup.value,
    content: screenContent.value
  };

  try {
    localStorage.setItem(storageKey, JSON.stringify(details));
    updatePreview();
    message.textContent = "Event saved in this browser.";
    eventStatus.textContent = "Saved";
    savedSummary.textContent = "Event saved in browser";
  } catch {
    message.textContent = "Could not save the event in this browser.";
  }
});

document.querySelector("#resetButton").addEventListener("click", function () {
  form.reset();

  try {
    localStorage.removeItem(storageKey);
    message.textContent = "Saved event cleared.";
    eventStatus.textContent = "Draft";
    savedSummary.textContent = "Nothing saved yet";
  } catch {
    message.textContent = "Could not clear the saved event.";
  }

  updatePreview();
});

try {
  const savedEvent = JSON.parse(localStorage.getItem(storageKey));

  if (savedEvent) {
    eventName.value = savedEvent.name || "";
    eventDate.value = savedEvent.date || "";
    eventVenue.value = savedEvent.venue || "";
    displayGroup.value = savedEvent.group || "All campus displays";
    screenContent.value = savedEvent.content || "Welcome slide";
    message.textContent = "Your saved event was restored.";
    eventStatus.textContent = "Saved";
    savedSummary.textContent = "Event restored from browser";
  }
} catch {
  message.textContent = "Could not load the saved event.";
}

updatePreview();
