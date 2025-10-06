const txtUsuario = document.getElementById("txtUsuario");
const txtLatitud = document.getElementById("txtLatitud");
const txtLongitud = document.getElementById("txtLongitud");
const btnEnviar = document.getElementById("btnEnviar");
const btnRandom = document.getElementById("btnRandom");
const container = document.getElementById("container");

const conexion = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5266/MapacheWebSocketServer", {
    withCredentials: false,
  })
  .build();
conexion
  .start()
  .then((e) => {
    console.log("Conexión exitosa");
  })
  .catch((e) => {
    console.log("Error al conectar");
  });

btnEnviar.addEventListener("click", () => {
  const user = txtUsuario.value;
  conexion.invoke("SendCoords", user, txtLatitud.value, txtLongitud.value);
});

async function addUser() {
  try {
    const respuesta = await fetch("https://randomuser.me/api/");
    const json = await respuesta.json();
    console.log(json);
    const user = json.results[0];
    const lat = user.location.coordinates.latitude;
    const lng = json.results[0].location.coordinates.longitude;
    const name = user.name.first + " " + user.name.last;
    const genderAPI = user.gender;
    let gender = user.gender == "male" ? 1 : 0;
    conexion.invoke("SendCoords", name, lat, lng);
    conexion.invoke("SendGender", gender);
    const p = document.createElement("p");
    p.innerText = name;
    container.appendChild(p);
  } catch (error) {
    alert("Error al obtener usuarios");
  }
}

btnRandom.addEventListener("click", () => {
  addUser();
});
