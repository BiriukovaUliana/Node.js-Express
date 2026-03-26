const form = document.getElementById('turbineForm');
const listDiv = document.getElementById('turbinesList');
let powerChart;

document.addEventListener('DOMContentLoaded', loadData);

function loadData() {
    const data = localStorage.getItem('turbines');
    const turbines = data ? JSON.parse(data) : [];
    renderList(turbines);
    renderChart(turbines);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const newEntry = Object.fromEntries(formData);
    
    newEntry.date = new Date().toLocaleString('uk-UA');

    const data = localStorage.getItem('turbines');
    const turbines = data ? JSON.parse(data) : [];
    turbines.push(newEntry);
    
    localStorage.setItem('turbines', JSON.stringify(turbines));
    
    form.reset();
    loadData();
});

function renderList(turbines) {
    listDiv.innerHTML = turbines.map(t => `
        <div class="card">
            <h3>${t.name}</h3>
            <p><b>Тип:</b> <span>${t.type === 'horizontal' ? 'Горизонтальна' : 'Вертикальна'}</span></p>
            <p><b>Потужність:</b> <span>${t.power} кВт</span></p>
            <p><b>Лопатей:</b> <span>${t.count} шт.</span></p>
            <p><b>Геометрія:</b> <span>${t.height}м / ${t.diameter}м</span></p>
            <p><small style="color:gray">Додано: ${t.date}</small></p>
        </div>
    `).reverse().join('');
}

function renderChart(turbines) {
    const ctx = document.getElementById('powerChart').getContext('2d');
    if (powerChart) powerChart.destroy();

    powerChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: turbines.map(t => t.name),
            datasets: [{
                label: 'кВт',
                data: turbines.map(t => parseInt(t.power)),
                backgroundColor: 'rgba(58, 134, 255, 0.5)',
                borderColor: 'rgba(58, 134, 255, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                x: { ticks: { color: 'white' } }
            },
            plugins: { legend: { display: false } }
        }
    });
}