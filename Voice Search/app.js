function search(){
    const q=document.getElementById('box').value;
    fetch('/api/search?q='+q).then(r=>r.json()).then(d=>{
        document.getElementById('res').innerHTML=d.map(x=>"<li>"+x+"</li>").join("");
    });
}