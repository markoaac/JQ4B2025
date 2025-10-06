const nombres = ["Antonio", "Diego", "José", "Angel", "Octavio", "Geovanni"];
const data = {
  labels: nombres,
  datasets: [
    {
      label: "Sellos",
      data: [100, 20, 10, 50, 60, 80],
      backgroundColor: [
        "rgb(255, 99, 132)",
        "rgba(255, 159, 64, 0.2)",
        "rgba(255, 205, 86, 0.2)",
        "rgba(75, 192, 192, 0.2)",
        "rgba(54, 162, 235, 0.2)",
        "rgba(153, 102, 255, 0.2)",
      ],
      borderColor: [
        "rgb(255, 99, 132)",
        "rgb(255, 159, 64)",
        "rgb(255, 205, 86)",
        "rgb(75, 192, 192)",
        "rgb(54, 162, 235)",
        "rgb(153, 102, 255)",
      ],
      borderWidth: 1,
    },
  ],
};

const config = {
  type: "bar",
  data: data,
  options: {
    resposive : true
  },
};

const ctx = document.getElementById("grafica").getContext("2d");
const graficaSellos = new Chart(ctx, config);
