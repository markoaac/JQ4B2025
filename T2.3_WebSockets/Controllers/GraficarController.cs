using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace T2._3_WebSockets.Controllers
{
    public class GraficarController : Controller
    {
        public IActionResult Inicio()
        {
            return View();
        }
        public IActionResult MostrarGrafica()
        {
            return View();
        }
    }
}