// Cache the static calculator elements; query dynamic period controls from their rows.
const periodList = document.querySelector("#period-list");
const pageShell = document.querySelector(".page-shell");
const pageContent = document.querySelector(".page-content");
const pageHeader = document.querySelector(".topbar");
const pageIntro = document.querySelector(".intro");
const introCopy = document.querySelector(".intro-copy");
const calculator = document.querySelector(".calculator");
const calculationNote = document.querySelector(".calculation-note");
const projectCredit = document.querySelector(".project-credit");
const goalHoursInput = document.querySelector("#goal-hours");
const goalMinutesInput = document.querySelector("#goal-minutes");
const errorMessage = document.querySelector("#form-error");
const themeToggle = document.querySelector("#theme-toggle");
const currentModeLabel = document.querySelector("#current-mode-label");
const statusDot = document.querySelector(".status-dot");
const themeColor = document.querySelector('meta[name="theme-color"]');
const hideDistractionsButton = document.querySelector("#hide-distractions");
let nextPeriodId = 1;
let layoutSyncFrame = 0;
let introTransitionFinished = null;

function getPreferredTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("down-to-the-minute-theme");
  } catch {
    savedTheme = null;
  }
  // A saved choice is manual; otherwise, the active theme follows the device.
  if (savedTheme === "light" || savedTheme === "dark") {
    return { theme: savedTheme, source: "manual" };
  }
  const theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  return { theme, source: "system" };
}

function applyTheme(theme, source) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.themeSource = source;
  const isDark = theme === "dark";
  currentModeLabel.textContent = isDark ? "Dark Mode" : "Light Mode";
  const sourceLabel = source === "system" ? "Using system theme" : "Theme selected manually";
  statusDot.setAttribute("aria-label", sourceLabel);
  statusDot.title = sourceLabel;
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.setAttribute("title", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeColor.setAttribute("content", isDark ? "#111722" : "#f5f7fb");
}

const preferredTheme = getPreferredTheme();
applyTheme(preferredTheme.theme, preferredTheme.source);
window.requestAnimationFrame(() => {
  document.documentElement.dataset.themeReady = "true";
});

function toggleTheme() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme, "manual");
  try {
    localStorage.setItem("down-to-the-minute-theme", nextTheme);
  } catch {
    // Theme switching still works for the current page if storage is unavailable.
  }
  syncPageLayout();
}

themeToggle.addEventListener("click", () => {
  if (introTransitionFinished) {
    introTransitionFinished.then(toggleTheme, toggleTheme);
    return;
  }
  toggleTheme();
});

hideDistractionsButton.addEventListener("click", () => {
  const minimizeIntro = () => {
    pageIntro.setAttribute("aria-hidden", "true");
    hideDistractionsButton.remove();
    pageContent.classList.add("distractions-hidden");
    calculator.before(introCopy);
    introCopy.classList.add("calculation-note");
    introCopy.tabIndex = -1;
    introCopy.focus({ preventScroll: true });
    pageIntro.remove();
    pageShell.classList.toggle("compact-layout", shouldUseCompactLayout());
  };
  if (document.startViewTransition &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const transitionFinished = document.startViewTransition(minimizeIntro).finished;
    introTransitionFinished = transitionFinished;
    transitionFinished.then(
      () => {
        if (introTransitionFinished === transitionFinished) introTransitionFinished = null;
      },
      (error) => {
        if (introTransitionFinished === transitionFinished) introTransitionFinished = null;
        console.error("The intro minimize transition failed.", error);
      }
    );
  } else {
    minimizeIntro();
  }
});

function shouldUseCompactLayout() {
  const shellStyle = window.getComputedStyle(pageShell);
  const outerRowHeight = Math.max(
    pageIntro.getBoundingClientRect().height,
    introCopy.getBoundingClientRect().height,
    calculationNote.getBoundingClientRect().height
  );
  const centeredHeight =
    parseFloat(shellStyle.paddingTop) +
    pageHeader.getBoundingClientRect().height +
    outerRowHeight +
    calculator.getBoundingClientRect().height +
    outerRowHeight +
    projectCredit.getBoundingClientRect().height +
    parseFloat(shellStyle.paddingBottom);
  return centeredHeight > window.innerHeight;
}

// Use natural content flow when the centered layout would make the page scroll.
function syncPageLayout() {
  if (layoutSyncFrame) return; // The pending check will read the latest viewport and content.
  layoutSyncFrame = window.requestAnimationFrame(() => {
    layoutSyncFrame = 0;
    pageShell.classList.toggle("compact-layout", shouldUseCompactLayout());
  });
}

// Convert a whole-minute duration into a readable hours-and-minutes label.
function formatDuration(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${String(minutes).padStart(2, "0")}m`;
}

// Create a blank clock-in / clock-out row and connect its controls to the calculator.
function addPeriod() {
  const id = nextPeriodId++;
  const row = document.createElement("div");
  row.className = "period-row";
  row.dataset.periodId = String(id);
  row.innerHTML = `
    <div class="period-label">
      <span class="period-number">${periodList.children.length + 1}</span>
      <span>Period ${periodList.children.length + 1}</span>
    </div>
    <div class="time-fields">
      <div class="time-field">
        <label for="start-${id}">CLOCK IN</label>
        <input id="start-${id}" class="start-input" type="time" aria-label="Period ${periodList.children.length + 1} clock-in time">
      </div>
      <span class="time-separator" aria-hidden="true">to</span>
      <div class="time-field">
        <label for="end-${id}">CLOCK OUT</label>
        <input id="end-${id}" class="end-input" type="time" aria-label="Period ${periodList.children.length + 1} clock-out time">
      </div>
    </div>
    <button class="remove-button" type="button" aria-label="Remove period ${periodList.children.length + 1}">×</button>
  `;
  periodList.append(row);
  row.querySelectorAll("input").forEach((input) => input.addEventListener("input", update));
  // Removing a row renumbers the remaining rows and runs the calculation again.
  row.querySelector(".remove-button").addEventListener("click", () => {
    row.remove();
    renumberPeriods();
    update();
  });
  renumberPeriods();
  update();
}

// Keep visible period numbers and accessible input / button names in sync after row changes.
function renumberPeriods() {
  [...periodList.children].forEach((row, index) => {
    const number = index + 1;
    row.querySelector(".period-number").textContent = String(number);
    row.querySelector(".period-label > span:last-child").textContent = `Period ${number}`;
    row.querySelector(".start-input").setAttribute("aria-label", `Period ${number} clock-in time`);
    row.querySelector(".end-input").setAttribute("aria-label", `Period ${number} clock-out time`);
    row.querySelector(".remove-button").setAttribute("aria-label", `Remove period ${number}`);
  });
}

// Convert a browser time input's HH:MM value to minutes after midnight.
function parseTime(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

// Validate the configured workday goal and return it as a whole number of minutes.
function getGoal() {
  // Empty fields count as zero; the range check still rejects a zero-minute goal.
  const hours = Number(goalHoursInput.value);
  const minutes = Number(goalMinutesInput.value);
  if (!Number.isInteger(hours) || hours < 0 || hours > 24 ||
      !Number.isInteger(minutes) || minutes < 0 || minutes > 59 ||
      (hours === 24 && minutes > 0) || (hours === 0 && minutes === 0)) {
    throw new Error("Enter a workday goal from 1 minute to 24 hours.");
  }
  return hours * 60 + minutes;
}

// Validate the goal and periods, total completed work, and update the summary when valid.
function update() {
  let goal;
  let worked = 0;
  let incompletePeriods = 0;

  try {
    goal = getGoal();
    for (const row of periodList.children) {
      const startValue = row.querySelector(".start-input").value;
      const endValue = row.querySelector(".end-input").value;
      // Ignore rows where neither time has been entered.
      if (!startValue && !endValue) continue;
      if (!startValue) throw new Error("Add a clock-in time for each period with a clock-out time.");
      // Do not include an interval in worked time until its clock-out is entered.
      if (!endValue) {
        incompletePeriods += 1;
        continue;
      }

      const start = parseTime(startValue);
      let end = parseTime(endValue);
      // Equal times count as zero duration; only an earlier clock-out crosses midnight.
      if (end < start) end += 24 * 60;
      worked += end - start;
    }
    errorMessage.hidden = true;
  } catch (error) {
    // Keep the latest valid summary visible while displaying the validation error.
    errorMessage.textContent = error.message;
    errorMessage.hidden = false;
    syncPageLayout();
    return;
  }

  // Show overtime in worked time while capping remaining time and progress.
  const remaining = Math.max(0, goal - worked);
  const percent = Math.min(100, Math.round((worked / goal) * 100));
  document.querySelector("#remaining-time").textContent = formatDuration(remaining);
  document.querySelector("#worked-time").textContent = formatDuration(worked);
  document.querySelector("#goal-summary").textContent = formatDuration(goal);
  document.querySelector("#progress-fill").style.width = `${percent}%`;
  const progress = document.querySelector("#progress-track");
  progress.setAttribute("aria-valuenow", String(percent));
  document.querySelector("#result-caption").textContent =
    worked >= goal ? "You’ve reached your workday goal." :
    worked === 0 && incompletePeriods === 1 ? "Enter a clock-out time to count this period." :
    worked === 0 && incompletePeriods > 1 ? "Enter clock-out times to count these periods." :
    worked === 0 ? "You’re all set to get started." :
    `${formatDuration(worked)} worked so far. Keep going!`;
  syncPageLayout();
}

// Recalculate after goal or period edits and whenever periods are added or removed.
document.querySelector("#add-period").addEventListener("click", addPeriod);
goalHoursInput.addEventListener("input", update);
goalMinutesInput.addEventListener("input", update);
window.addEventListener("resize", syncPageLayout);
window.addEventListener("load", syncPageLayout);
addPeriod();
