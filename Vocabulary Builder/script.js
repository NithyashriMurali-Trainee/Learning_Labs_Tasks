const vocab = {"resilient": {"def": "Able to recover quickly from difficulties", "syn": ["strong", "tough", "flexible"], "sentences": ["She is a resilient person who never gives up.", "The resilient system recovered after failure.", "Resilient teams adapt to change."]}, "concise": {"def": "Giving information clearly and briefly", "syn": ["brief", "compact", "succinct"], "sentences": ["He gave a concise explanation.", "Keep answers concise in interviews.", "A concise report saves time."]}, "innovate": {"def": "Introduce new ideas or methods", "syn": ["create", "invent", "develop"], "sentences": ["Companies must innovate to survive.", "Engineers innovate solutions.", "Startups innovate rapidly."]}, "efficient": {"def": "Achieving maximum productivity with minimum effort", "syn": ["productive", "effective", "optimized"], "sentences": ["Efficient code runs faster.", "Automation makes processes efficient.", "Efficient systems save resources."]}, "robust": {"def": "Strong and able to withstand stress", "syn": ["durable", "strong", "stable"], "sentences": ["The application is robust.", "A robust design prevents failures.", "Robust systems scale well."]}, "scalable": {"def": "Able to grow or expand efficiently", "syn": ["expandable", "flexible", "growth-ready"], "sentences": ["The architecture is scalable.", "Scalable apps handle more users.", "Cloud systems are scalable."]}, "optimize": {"def": "Make something as effective as possible", "syn": ["improve", "enhance", "refine"], "sentences": ["Optimize the algorithm for speed.", "We optimize performance regularly.", "Optimization reduces cost."]}, "secure": {"def": "Protected against threats or attacks", "syn": ["safe", "protected", "encrypted"], "sentences": ["Secure systems prevent breaches.", "Authentication keeps data secure.", "Security is critical in apps."]}, "reliable": {"def": "Consistently good in quality or performance", "syn": ["dependable", "trustworthy", "stable"], "sentences": ["The service is reliable.", "Reliable servers reduce downtime.", "Testing ensures reliability."]}, "maintain": {"def": "Keep something in good condition", "syn": ["preserve", "manage", "support"], "sentences": ["Maintain the codebase.", "Systems need regular maintenance.", "Good docs help maintain software."]}}
let current="", quizWord="";

function loadWord(){
 const w=document.getElementById("wordInput").value.toLowerCase();
 if(!vocab[w]){alert("Word not found");return;}
 current=w;
 document.getElementById("w").innerText=w;
 document.getElementById("d").innerText=vocab[w].def;
 document.getElementById("s").innerText=vocab[w].syn.join(", ");
 const ul=document.getElementById("ex"); ul.innerHTML="";
 vocab[w].sentences.forEach(x=>{
  let li=document.createElement("li"); li.innerText=x; ul.appendChild(li);
 });
 quizWord=w;
 let q=vocab[w].sentences[Math.floor(Math.random()*vocab[w].sentences.length)];
 document.getElementById("quizQ").innerText=q.replace(w,"_____");
}

function check(){
 const a=document.getElementById("quizA").value.toLowerCase();
 document.getElementById("res").innerText = 
 a===quizWord ? "Correct ✅":"Wrong ❌ Correct: "+quizWord;
}

function favorite(){
 let f=JSON.parse(localStorage.getItem("fav")||"[]");
 if(!f.includes(current)) f.push(current);
 localStorage.setItem("fav",JSON.stringify(f));
 loadFav();
}

function loadFav(){
 let f=JSON.parse(localStorage.getItem("fav")||"[]");
 const ul=document.getElementById("fav"); ul.innerHTML="";
 f.forEach(x=>{let li=document.createElement("li"); li.innerText=x; ul.appendChild(li);});
}
loadFav();
