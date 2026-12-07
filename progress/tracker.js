// Progress tracker logic.
// Done state = (ticked by Claude in the HTML) OR (ticked by you in this browser).
// Your own clicks are stored in localStorage and override the HTML value.

const STORAGE_KEY = "taskmanager-learning-progress-v1";

function loadOverrides() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {}; // private mode / blocked storage: tracker still works, just without memory
  }
}
function saveOverrides(overrides) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides)); } catch { /* ignore */ }
}

let overrides = loadOverrides();
const tasks = [...document.querySelectorAll(".task")];

// Remember what Claude set in the HTML, before applying the browser overrides
tasks.forEach((li) => {
  const box = li.querySelector("input");
  li.dataset.reviewed = box.defaultChecked ? "1" : "";
  const id = li.dataset.id;
  if (id in overrides) box.checked = overrides[id];

  box.addEventListener("change", () => {
    if (box.checked === box.defaultChecked) delete overrides[id]; // same as the file: no override needed
    else overrides[id] = box.checked;
    saveOverrides(overrides);
    render();
  });
});

function render() {
  let done = 0;
  tasks.forEach((li) => {
    const checked = li.querySelector("input").checked;
    const reviewed = li.dataset.reviewed === "1";
    li.classList.toggle("done", checked);
    li.classList.toggle("reviewed", checked && reviewed);
    li.classList.toggle("self-marked", checked && !reviewed);
    li.classList.remove("next-up");
    if (checked) done++;
  });

  // Per-phase progress
  document.querySelectorAll(".phase").forEach((phase) => {
    const items = phase.querySelectorAll(".task");
    const d = phase.querySelectorAll(".task.done").length;
    const pct = items.length ? Math.round((d / items.length) * 100) : 0;
    phase.querySelector(".bar span").style.width = pct + "%";
    phase.querySelector(".count").textContent = `${d} / ${items.length}`;
    phase.classList.toggle("complete", d === items.length && items.length > 0);
  });

  // Overall progress
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  document.getElementById("ring").style.setProperty("--pct", pct);
  document.getElementById("overallPct").textContent = pct + "%";
  document.getElementById("overallCount").textContent = `${done} / ${tasks.length}`;

  // Next up = first unfinished task
  const next = tasks.find((li) => !li.classList.contains("done"));
  const nextEl = document.getElementById("nextUp");
  if (next) {
    next.classList.add("next-up");
    nextEl.textContent = `${next.dataset.id} · ${next.querySelector(".tt").firstChild.textContent.trim()}`;
  } else {
    nextEl.textContent = "Everything done 🎉";
  }
}

// Filters
document.querySelectorAll(".filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.toggle("active", b === btn));
    document.body.dataset.filter = btn.dataset.filter;
  });
});

// Reset only the browser ticks (two clicks to confirm, since confirm() may be blocked)
const resetBtn = document.getElementById("resetLocal");
resetBtn.addEventListener("click", () => {
  if (resetBtn.dataset.armed) {
    overrides = {};
    saveOverrides(overrides);
    tasks.forEach((li) => { const b = li.querySelector("input"); b.checked = b.defaultChecked; });
    delete resetBtn.dataset.armed;
    resetBtn.textContent = "Reset my browser ticks";
    render();
  } else {
    resetBtn.dataset.armed = "1";
    resetBtn.textContent = "Click again to confirm";
    setTimeout(() => { delete resetBtn.dataset.armed; resetBtn.textContent = "Reset my browser ticks"; }, 3000);
  }
});

render();
