const form = document.getElementById("delayForm");
const trainLineEl = document.getElementById("trainLine");
const delayMinsEl = document.getElementById("delayMins");

const helper = document.getElementById("helper");
const result = document.getElementById("result");
const badge = document.getElementById("resultBadge");
const meta = document.getElementById("resultMeta");
const explain = document.getElementById("resultExplain");

const resetBtn = document.getElementById("resetBtn");
const statusPill = document.getElementById("statusPill");
const statusPillText = statusPill.querySelector(".statusPill__text");

function setTheme(theme) {
  document.body.classList.remove("theme-calm", "theme-alert");
  document.body.classList.add(theme);
  statusPillText.textContent = theme === "theme-alert" ? "ALERT" : "Calm";
}

function classifyDecision(delay) {
  // v0 rules — clear, explainable, easy to demo
  if (delay <= 5) {
    return {
      decision: "STAY",
      emoji: "✅",
      theme: "theme-calm",
      sentence: "Short delay. Staying is usually the fastest move."
    };
  }
  if (delay <= 12) {
    return {
      decision: "STAY",
      emoji: "⏳",
      theme: "theme-calm",
      sentence: "Moderate delay. Wait a bit — switching may waste more time."
    };
  }
  if (delay <= 20) {
    return {
      decision: "SWITCH",
      emoji: "🔁",
      theme: "theme-alert",
      sentence: "This delay is long enough that switching routes is likely smarter."
    };
  }
  return {
    decision: "REROUTE",
    emoji: "🚨",
    theme: "theme-alert",
    sentence: "High delay. Reroute now to avoid getting stuck."
  };
}

function safeNumber(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  return n;
}

function showResult(line, delay, out) {
  setTheme(out.theme);

  badge.textContent = `${out.emoji} ${out.decision}`;
  meta.textContent = `Line ${line} • ${delay} min delay`;
  explain.textContent = out.sentence;

  result.hidden = false;
  helper.textContent = "";
}

function resetAll() {
  form.reset();
  result.hidden = true;
  helper.textContent = "";
  setTheme("theme-calm");
  trainLineEl.focus();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const line = trainLineEl.value?.trim();
  const delay = safeNumber(delayMinsEl.value);

  if (!line) {
    helper.textContent = "Pick a train line first.";
    return;
  }
  if (delay === null || delay < 0) {
    helper.textContent = "Enter delay minutes (0 or more).";
    return;
  }
  if (delay > 180) {
    helper.textContent = "Keep it realistic (0–180 mins).";
    return;
  }

  const out = classifyDecision(delay);
  showResult(line, delay, out);
});

resetBtn.addEventListener("click", resetAll);

// Good default
setTheme("theme-calm");
