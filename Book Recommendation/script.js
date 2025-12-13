
const books = [
 {title:"Atomic Habits", tags:["habits","productivity","career","motivation"]},
 {title:"Deep Work", tags:["focus","productivity","career"]},
 {title:"Clean Code", tags:["programming","technology","software"]},
 {title:"The Lean Startup", tags:["startup","business","technology"]},
 {title:"Zero to One", tags:["startup","innovation","business"]},
 {title:"Ikigai", tags:["life","purpose","motivation"]},
 {title:"Rich Dad Poor Dad", tags:["finance","money","career"]},
 {title:"You Don't Know JS", tags:["javascript","programming","technology"]}
];

function recommend(){
 const input=document.getElementById("input").value.toLowerCase();
 if(!input){ alert("Enter description"); return; }

 const keywords=input.split(/\W+/);

 const scored=books.map(b=>{
   const matches=b.tags.filter(t=>keywords.includes(t));
   return {...b, score: matches.length, matches};
 }).filter(b=>b.score>0)
   .sort((a,b)=>b.score-a.score);

 const container=document.getElementById("results");
 container.innerHTML="";

 if(scored.length===0){
   container.innerHTML="<p>No strong matches. Try different keywords.</p>";
   return;
 }

 scored.forEach(b=>{
   const div=document.createElement("div");
   div.className="book-card";
   div.innerHTML=`
     <h3>${b.title}</h3>
     <p class="score">Match Score: ${b.score}</p>
     <p class="match">Matched Keywords: ${b.matches.join(", ")}</p>
     <button onclick="saveBook('${b.title}','Interested')">Interested</button>
     <button onclick="saveBook('${b.title}','Not Interested')">Not Interested</button>
   `;
   container.appendChild(div);
 });
}

function saveBook(title,status){
 const saved=JSON.parse(localStorage.getItem("savedBooks")||"[]");
 saved.push({title,status});
 localStorage.setItem("savedBooks",JSON.stringify(saved));
 loadSaved();
}

function loadSaved(){
 const ul=document.getElementById("saved");
 ul.innerHTML="";
 const saved=JSON.parse(localStorage.getItem("savedBooks")||"[]");
 saved.forEach(b=>{
   const li=document.createElement("li");
   li.className=b.status==="Interested"?"interested":"not-interested";
   li.innerText=`${b.title} – ${b.status}`;
   ul.appendChild(li);
 });
}

loadSaved();
