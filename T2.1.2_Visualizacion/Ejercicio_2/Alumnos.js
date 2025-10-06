const txtAnio = document.getElementById("anio");
const txtInscritos = document.getElementById("inscritos");
const ctx = document.getElementById("estadisticas").getContext('2d');
const btn = document.getElementById("btnGraficar");
let inscritos = [];

const config = {
  type: "bar",
  data: {
    labels: inscritos.map(inscrito => inscrito.anio),
    datasets:[
        {
            label: "Inscritos por Año",
            data: inscritos.map(inscrito => inscrito.alumnosInscritos),
        }
    ]
  },
  options: {
    resposive : true
  },
};
const myChart = new Chart(ctx, config);
btn.addEventListener("click",() =>{
    inscritos.push({
        anio : txtAnio.value, alumnosInscritos: parseInt(txtInscritos.value)
    });
    myChart.data.labels.push(txtAnio.value);
    myChart.data.datasets[0].data = inscritos.map(item => item.alumnosInscritos);
    myChart.update();
   
});

