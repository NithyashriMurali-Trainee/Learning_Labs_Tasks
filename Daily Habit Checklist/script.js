const suggestionsMap = {
  study: ["Revise notes", "Practice coding"],
  exercise: ["Stretching", "Morning walk"],
  reading: ["Read 10 pages", "Read non-fiction"],
  meditation: ["Breathing exercise", "Gratitude journaling"]
};

function todayKey() {
  return new Date().toISOString().split("T")[0];
}

function addHabit() {
  const input = document.getElementById("habitInput");
  const name = input.value.trim().toLowerCase();
  if (!name) return;

  const habits = JSON.parse(localStorage.getItem(todayKey())) || [];
  habits.push({ name, done: false });
  localStorage.setItem(todayKey(), JSON.stringify(habits));
  input.value = "";
  loadHabits();
}

function toggleHabit(i) {
  const habits = JSON.parse(localStorage.getItem(todayKey()));
  habits[i].done = !habits[i].done;
  localStorage.setItem(todayKey(), JSON.stringify(habits));
  loadHabits();
}

function loadHabits() {
  const habits = JSON.parse(localStorage.getItem(todayKey())) || [];
  const ul = document.getElementById("habitList");
  ul.innerHTML = "";

  habits.forEach((h, i) => {
    const li = document.createElement("li");
    if (h.done) li.classList.add("done");

    li.innerHTML = `
      <input type="checkbox" ${h.done ? "checked" : ""} onchange="toggleHabit(${i})">
      <span>${h.name}</span>
    `;
    ul.appendChild(li);
  });

  generateSuggestions(habits);
}

function generateSuggestions(habits) {
  const ul = document.getElementById("suggestions");
  ul.innerHTML = "";

  habits.forEach(h => {
    if (suggestionsMap[h.name]) {
      suggestionsMap[h.name].forEach(s => {
        const li = document.createElement("li");
        li.innerText = s;
        ul.appendChild(li);
      });
    }
  });
}

function loadSummary() {
  const ul = document.getElementById("summary");
  ul.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    const habits = JSON.parse(localStorage.getItem(key));

    if (!habits) {
      ul.innerHTML += `<li>${key} → No data</li>`;
    } else {
      const done = habits.filter(h => h.done).length;
      ul.innerHTML += `<li>${key} → ${done} / ${habits.length} completed</li>`;
    }
  }
}

loadHabits();
loadSummary();
