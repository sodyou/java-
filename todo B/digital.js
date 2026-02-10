const clock = document.getElementById("clock");
const dateDisplay = document.getElementById("date");

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // AM/PM format
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert 0 → 12

  // Leading zeros
  const hh = hours < 10 ? "0" + hours : hours;
  const mm = minutes < 10 ? "0" + minutes : minutes;
  const ss = seconds < 10 ? "0" + seconds : seconds;

  // Update clock display
  clock.textContent = `${hh}:${mm}:${ss} ${ampm}`;

  // Dynamic color based on hour
  if (hours >= 6 && hours < 12) clock.style.color = "orange";       // morning
  else if (hours >= 12 && hours < 18) clock.style.color = "green";  // afternoon
  else if (hours >= 18 && hours <= 23) clock.style.color = "blue";  // evening
  else clock.style.color = "purple";                                // night

  // Display full date
  const options = { weekday: "long", month: "short", day: "numeric", year: "numeric" };
  dateDisplay.textContent = now.toLocaleDateString("en-US", options);
}

// Initial call
updateClock();
// Update every second
setInterval(updateClock, 1000);
