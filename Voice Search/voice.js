const input = document.getElementById('searchInput');
const micBtn = document.getElementById('micBtn');
const results = document.getElementById('results');

let recognition;

if ("webkitSpeechRecognition" in window) {
  recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;
}

function showResults(msg) {
  results.innerHTML = `<div class="result">${msg}</div>`;
}

micBtn.onclick = () => {
  if (!recognition) {
    showResults("Speech Recognition not supported. Use Chrome browser.");
    return;
  }

  recognition.start();
  micBtn.textContent = "🎙 Listening...";
  micBtn.classList.add("listening");
};

if (recognition) {
  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    input.value = text;

    showResults("Heard: " + text);

    handleVoiceCommand(text);

    micBtn.textContent = "🎤 Start";
    micBtn.classList.remove("listening");
  };

  recognition.onerror = () => {
    micBtn.textContent = "🎤 Start";
    micBtn.classList.remove("listening");
  };
}

// ---------------------------
// VOICE COMMAND HANDLER
// ---------------------------
function handleVoiceCommand(text) {
  const q = text.toLowerCase().trim();

  // GOOGLE SEARCH
  if (q.startsWith("search ")) {
    const query = q.replace("search ", "");
    window.open("https://google.com/search?q=" + encodeURIComponent(query));
    return;
  }

  // YOUTUBE SEARCH
  if (q.startsWith("youtube ")) {
    const query = q.replace("youtube ", "");
    window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(query));
    return;
  }

  // OPEN WEBSITE
  if (q.startsWith("open ")) {
    let site = q.replace("open ", "").trim();
    if (!site.startsWith("http")) site = "https://" + site;
    window.open(site);
    return;
  }

  // DEFAULT: Filter local demo results
  showResults("No redirect matched. Local result: " + text);
}
