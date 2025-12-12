const ctx = document.getElementById('chart').getContext('2d');
let chart = new Chart(ctx, {
    type: 'line',
    data: { labels: [], datasets: [{ data: [] }] }
});
setInterval(async () => {
    const r = await fetch('/api/prices').then(r=>r.json());
    chart.data.labels.push(new Date(r.time).toLocaleTimeString());
    chart.data.datasets[0].data.push(r.price);
    chart.update();
}, 1000);