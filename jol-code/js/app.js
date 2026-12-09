// Jol app logic. Plain JavaScript, no framework.
// The two pieces of state are the same as the Figma prototype variables:
//   isLoggedIn  -> localStorage "jol.loggedIn"
//   isTripSaved -> localStorage "jol.trip" (the saved trip, or nothing)

// ---------- State helpers ----------
function isLoggedIn() {
  return localStorage.getItem("jol.loggedIn") === "true";
}
function setLoggedIn(value) {
  localStorage.setItem("jol.loggedIn", value ? "true" : "false");
}
function getSavedTrip() {
  const json = localStorage.getItem("jol.trip");
  return json ? JSON.parse(json) : null;
}
function saveTrip(trip) {
  localStorage.setItem("jol.trip", JSON.stringify(trip));
}
function deleteTrip() {
  localStorage.removeItem("jol.trip");
}
function findDestination(id) {
  return DESTINATIONS.find(d => d.id === id) || DESTINATIONS[0];
}

// "Sat 12 Dec" + 2 days -> "Sat 12 – Sun 13 Dec · 2 days"
function formatDates(start, days) {
  const dayNames = ["Sat", "Sun", "Mon"];
  const [, dayNumber, month] = start.split(" ");
  const label = days === 1 ? "1 day" : days + " days";
  if (days === 1) return `${start} · ${label}`;
  const endNumber = Number(dayNumber) + days - 1;
  return `Sat ${dayNumber} – ${dayNames[days - 1]} ${endNumber} ${month} · ${label}`;
}

// ---------- Shared pieces ----------
// Artwork: CSS variables carry the destination colors (like art/* variables in Figma).
function artHTML(d, extraClass = "") {
  const a = d.art;
  return `<div class="art ${extraClass}" style="--sky:${a.sky};--back:${a.back};--front:${a.front};--ground:${a.ground};--sun:${a.sun}" aria-hidden="true">
    <div class="sun"></div><div class="back"></div><div class="front"></div><div class="ground"></div>
  </div>`;
}

function cardHTML(d) {
  return `<a class="card" href="details.html?id=${d.id}">
    ${artHTML(d)}
    <div class="card-body">
      <span class="eyebrow">${d.type} · ${d.days === 1 ? "1 day" : d.days + " days"}</span>
      <h3 class="h3">${d.name}</h3>
      <p class="small">${d.region}</p>
      <p class="small">${d.travelTime}</p>
    </div>
  </a>`;
}

// Navbar has two versions, like the Figma component "Navbar" (Auth = Guest / Signed in).
function renderNavbar(activePage) {
  const header = document.getElementById("navbar");
  const links = isLoggedIn()
    ? `<a href="explore.html" class="${activePage === "explore" ? "active" : ""}">Explore</a>
       <a href="my-trips.html" class="${activePage === "trips" ? "active" : ""}">My Trips</a>
       <a href="index.html#about">About</a>`
    : `<a href="explore.html" class="${activePage === "explore" ? "active" : ""}">Explore</a>
       <a href="explore.html">Destinations</a>
       <a href="index.html#about">About</a>`;
  const actions = isLoggedIn()
    ? `<button class="btn btn-secondary" id="logout">Log out</button>`
    : `<button class="btn btn-secondary" id="open-login">Log in</button>`;
  header.innerHTML = `<div class="navbar">
      <a class="logo" href="index.html">jol.</a>
      <nav>${links}</nav>
      <div class="actions">${actions}<a class="btn btn-primary" href="explore.html">Plan a trip</a></div>
    </div>`;

  const loginButton = document.getElementById("open-login");
  if (loginButton) loginButton.addEventListener("click", () => openLogin(null));
  const logoutButton = document.getElementById("logout");
  if (logoutButton) logoutButton.addEventListener("click", () => {
    setLoggedIn(false);
    window.location.href = "index.html";
  });
}

// ---------- Log in modal ----------
// afterLogin is a function to run after a successful log in (for example: save the trip).
let afterLogin = null;

function createLoginDialog() {
  const dialog = document.createElement("dialog");
  dialog.id = "login-dialog";
  dialog.innerHTML = `<form method="dialog" novalidate>
      <h2 class="h3">Welcome back</h2>
      <p class="small">Log in to keep this trip in My Trips.</p>
      <label>Email
        <input class="input" id="email" type="email" placeholder="you@example.com" autocomplete="email">
        <span class="helper" id="email-helper"></span>
      </label>
      <label>Password
        <input class="input" id="password" type="password" placeholder="••••••••" autocomplete="current-password">
      </label>
      <div class="dialog-actions">
        <button type="button" class="btn btn-secondary" id="close-login">Cancel</button>
        <button type="submit" class="btn btn-primary">Log in</button>
      </div>
    </form>`;
  document.body.appendChild(dialog);

  dialog.querySelector("#close-login").addEventListener("click", () => dialog.close());
  dialog.querySelector("form").addEventListener("submit", event => {
    const email = dialog.querySelector("#email");
    const helper = dialog.querySelector("#email-helper");
    // Simple check: an email needs "@" and a "." after it. This is the error state from Figma.
    const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value);
    if (!valid) {
      event.preventDefault();
      email.classList.add("error");
      helper.textContent = "Enter a valid email, like name@mail.com";
      return;
    }
    setLoggedIn(true);
    if (afterLogin) afterLogin();
    else window.location.reload();
  });
}

function openLogin(callback) {
  afterLogin = callback;
  document.getElementById("login-dialog").showModal();
}

// ---------- Pages ----------
function initLanding() {
  const featured = DESTINATIONS.slice(0, 3);
  document.getElementById("featured").innerHTML = featured.map(cardHTML).join("");
}

function initExplore() {
  const grid = document.getElementById("results");
  const count = document.getElementById("count");
  const empty = document.getElementById("no-results");
  const search = document.getElementById("search");
  const chips = document.querySelectorAll(".chip");
  let type = "All";

  function render() {
    const text = search.value.trim().toLowerCase();
    const list = DESTINATIONS.filter(d =>
      (type === "All" || d.type === type) && d.name.toLowerCase().includes(text)
    );
    grid.innerHTML = list.map(cardHTML).join("");
    count.textContent = list.length === 1 ? "1 destination" : list.length + " destinations";
    empty.hidden = list.length > 0;
  }

  chips.forEach(chip => chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("selected"));
    chip.classList.add("selected");
    type = chip.dataset.type;
    render();
  }));
  search.addEventListener("input", render);
  document.getElementById("reset").addEventListener("click", () => {
    search.value = "";
    chips[0].click();
  });
  render();
}

function initDetails() {
  const id = new URLSearchParams(window.location.search).get("id");
  const d = findDestination(id);
  document.title = d.name + " · Jol";
  document.getElementById("details").innerHTML = `
    ${artHTML(d, "large")}
    <div class="panel">
      <span class="eyebrow">${d.type}</span>
      <h1 class="h2">${d.name}</h1>
      <p class="small">${d.region}</p>
      <div class="facts">
        <span class="fact">${d.travelTime}</span>
        <span class="fact">Best: ${d.season}</span>
        <span class="fact">${d.days === 1 ? "1 day" : d.days + " days"}</span>
      </div>
      <p>${d.description}</p>
      <h2 class="h3">What to do</h2>
      <ul>${d.activities.map(a => `<li>${a}</li>`).join("")}</ul>
      <a class="btn btn-primary" href="planner.html?id=${d.id}">Plan this trip</a>
    </div>`;
}

function initPlanner() {
  const id = new URLSearchParams(window.location.search).get("id");
  const d = findDestination(id);
  let days = d.days;

  document.getElementById("dest-name").textContent = d.name;
  document.getElementById("dest-region").textContent = d.region;
  document.getElementById("back").href = "details.html?id=" + d.id;

  const dateSelect = document.getElementById("start-date");
  dateSelect.innerHTML = `<option value="">Choose a weekend</option>` +
    WEEKENDS.map(w => `<option>${w}</option>`).join("");

  const summary = document.getElementById("summary");
  const plan = document.getElementById("plan");
  const lengthButtons = document.querySelectorAll(".segmented button");
  const toast = document.getElementById("planner-toast");

  const saveButton = document.getElementById("save");

  function render() {
    // FR-7: "Save trip" stays disabled until a date is chosen (the "No date selected" state in Figma).
    saveButton.disabled = !dateSelect.value;
    toast.hidden = Boolean(dateSelect.value);
    lengthButtons.forEach(b => b.classList.toggle("selected", Number(b.dataset.days) === days));
    summary.textContent = dateSelect.value
      ? `${formatDates(dateSelect.value, days)} · ${d.travelTime}`
      : "Pick a weekend to see your dates.";
    // Show only as many days as the trip length (like showDay2 / showDay3 in Figma).
    plan.innerHTML = d.plan.slice(0, days)
      .map((text, i) => `<div class="day"><strong>Day ${i + 1}</strong><p class="small">${text}</p></div>`)
      .join("");
  }

  lengthButtons.forEach(b => b.addEventListener("click", () => {
    days = Number(b.dataset.days);
    render();
  }));
  dateSelect.addEventListener("change", render);

  function save() {
    saveTrip({ id: d.id, start: dateSelect.value, days: days });
    window.location.href = "my-trips.html?saved=1";
  }

  // Save: the same condition as in the Figma prototype.
  saveButton.addEventListener("click", () => {
    if (isLoggedIn()) save();
    else openLogin(save);
  });

  render();
}

function initMyTrips() {
  const list = document.getElementById("trips");
  const empty = document.getElementById("empty");
  const toast = document.getElementById("saved-toast");
  const confirmDialog = document.getElementById("confirm");

  if (!isLoggedIn()) {
    // My Trips is only for registered users.
    openLogin(() => window.location.reload());
  }
  toast.hidden = !new URLSearchParams(window.location.search).has("saved");

  function render() {
    const trip = getSavedTrip();
    empty.hidden = Boolean(trip);
    if (!trip) {
      list.innerHTML = "";
      return;
    }
    const d = findDestination(trip.id);
    list.innerHTML = `<div class="trip">
        ${artHTML(d)}
        <div class="info">
          <h2 class="h3">${d.name}</h2>
          <p class="small">${formatDates(trip.start, trip.days)}</p>
          <span class="badge">SAVED</span>
        </div>
        <button class="btn btn-secondary" id="delete">Delete</button>
      </div>`;
    document.getElementById("delete").addEventListener("click", () => confirmDialog.showModal());
  }

  document.getElementById("confirm-cancel").addEventListener("click", () => confirmDialog.close());
  document.getElementById("confirm-delete").addEventListener("click", () => {
    deleteTrip();
    toast.hidden = true;
    confirmDialog.close();
    render();
  });
  render();
}

// ---------- Start ----------
// Each HTML page says which page it is: <body data-page="explore">
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  renderNavbar(page);
  createLoginDialog();
  if (page === "landing") initLanding();
  if (page === "explore") initExplore();
  if (page === "details") initDetails();
  if (page === "planner") initPlanner();
  if (page === "trips") initMyTrips();
});
