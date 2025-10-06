using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.SignalR;
namespace T2._3_WebSockets.Hubs
{
    public class MyHub : Hub
    {
        public async Task SendMessage(string mensaje)
        {
            await Clients.All.SendAsync("RepartirMensajes", mensaje);
        }

        public async Task SendCoords(string user, string lat, string lng)
        {
            await Clients.All.SendAsync("responseCoords", user, lat, lng);
        }
        

        public async Task SendGender(int valor)
        {
            await Clients.All.SendAsync("addValue", valor);
        }

        public override async Task OnConnectedAsync()
        {
            await Clients.All.SendAsync("IngresoUsuario");
            await base.OnConnectedAsync();
        }
    }
}