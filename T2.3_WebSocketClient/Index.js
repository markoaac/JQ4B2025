const conexion = new signalR.HubConnectionBuilder()
                .withUrl("http://localhost:5266/MapacheWebSocketServer", 
                    { withCredentials : false})
                .build();
conexion.start().then((e) => {
    console.log("Conexión exitosa");
}).catch((e) => {
    console.log("Error al conectar");
});

