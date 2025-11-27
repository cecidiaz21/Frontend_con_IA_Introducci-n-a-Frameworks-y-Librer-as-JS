const ctx = document.getElementById('graficoVentas');
const form = document.getElementById('formVentas');

let ventas = JSON.parse(localStorage.getItem('ventas')) || [];

const chart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ventas.map(v => v.mes),
    datasets: [{
      label: 'Monto de Ventas ($)',
      data: ventas.map(v => v.monto),
      backgroundColor: '#2e86de'
    }]
  },
  options: { responsive: true, scales: { y: { beginAtZero: true } } }
});

const config = {
  type: 'line',
  data: data,
  options: {
    indexAxis: 'y',
    scales: {
      x: {
        beginAtZero: true
      }
    }
  }
};

const labels = Utils.months({count: 7});
const data = {
  labels: labels,
  datasets: [{
    axis: 'y',
    label: 'My First Dataset',
    data: [65, 59, 80, 81, 56, 55, 40],
    fill: false,
    backgroundColor: [
      'rgba(255, 99, 132, 0.2)',
      'rgba(255, 159, 64, 0.2)',
      'rgba(255, 205, 86, 0.2)',
      'rgba(75, 192, 192, 0.2)',
      'rgba(54, 162, 235, 0.2)',
      'rgba(153, 102, 255, 0.2)',
      'rgba(201, 203, 207, 0.2)'
    ],
    borderColor: [
      'rgb(255, 99, 132)',
      'rgb(255, 159, 64)',
      'rgb(255, 205, 86)',
      'rgb(75, 192, 192)',
      'rgb(54, 162, 235)',
      'rgb(153, 102, 255)',
      'rgb(201, 203, 207)'
    ],
    borderWidth: 1
  }]
};

form.addEventListener('submit', e => {
  e.preventDefault();
  const mes = document.getElementById('mes').value.trim();
  const monto = parseFloat(document.getElementById('monto').value);

  if (mes && !isNaN(monto)) {
    ventas.push({ mes, monto });
    localStorage.setItem('ventas', JSON.stringify(ventas));
    chart.data.labels = ventas.map(v => v.mes);
    chart.data.datasets[0].data = ventas.map(v => v.monto);
    chart.update();
    form.reset();
  }
});