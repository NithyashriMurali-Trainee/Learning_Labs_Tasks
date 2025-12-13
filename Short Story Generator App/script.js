
let currentStory = "";
let isFav = false;

// Story templates with dynamic behavior
const templates = [
  (a,b,c) => `Once upon a time, ${a} lived in a place ruled by ${b}. 
  Every day, ${a} struggled with ${c}, but instead of giving up, 
  this challenge transformed ${a}'s destiny forever.`,

  (a,b,c) => `In a distant land, ${a} discovered ${b} hidden behind 
  an ancient mystery. What began as curiosity soon turned into ${c}, 
  changing the course of their life.`,

  (a,b,c) => `${a} never believed in ${b} until the day ${c} appeared.
  That single moment taught ${a} that unexpected things often shape 
  the strongest stories.`,

  (a,b,c) => `The journey of ${a} through ${b} was filled with lessons.
  When faced with ${c}, ${a} realized that courage is born from hardship.`
];

function generateStory() {
  const a = w1.value.trim();
  const b = w2.value.trim();
  const c = w3.value.trim();

  if (!a || !b || !c) {
    alert("Please enter all 3 words");
    return;
  }

  const template = templates[Math.floor(Math.random() * templates.length)];
  currentStory = template(a, b, c);

  document.getElementById("story").innerText = currentStory;
  isFav = false;
}

function saveStory() {
  if (!currentStory) return;

  const stories = JSON.parse(localStorage.getItem("stories")) || [];
  stories.push({ text: currentStory, fav: isFav });
  localStorage.setItem("stories", JSON.stringify(stories));
  loadHistory();
}

function toggleFavorite() {
  if (!currentStory) return;
  isFav = !isFav;
  alert(isFav ? "Marked as Favorite ⭐" : "Removed from Favorites");
}

function loadHistory() {
  const stories = JSON.parse(localStorage.getItem("stories")) || [];
  const ul = document.getElementById("history");
  ul.innerHTML = "";

  stories.forEach((s, i) => {
    const li = document.createElement("li");
    li.innerHTML = 
      (s.fav ? "⭐ " : "") + s.text;
    ul.appendChild(li);
  });
}

loadHistory();
