const btnAgregar = document.getElementById("btnAgregar");

const map = L.map('map').setView([51.505, -0.09], 1);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

async function addUser(){
    try {
        const respuesta = await fetch('https://randomuser.me/api/');
        const json = await respuesta.json();
        console.log(json);
        const user = json.results[0];
        const lat = user.location.coordinates.latitude;
        const lng = json.results[0].location.coordinates.longitude;
        const name = user.name.first + " " + user.name.last;
        let marker = L.marker([lat, lng]).addTo(map);
        marker.bindPopup("<b>Aquí vive</b><br>" + name).openPopup();
    } catch (error) {
        alert("Error al obtener usuarios");
    }
}

btnAgregar.addEventListener("click",() => {
    addUser();
});

