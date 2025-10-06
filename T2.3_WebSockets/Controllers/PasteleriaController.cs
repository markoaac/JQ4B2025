
using Microsoft.AspNetCore.Mvc;

namespace T2._3_WebSockets.Controllers;

public class PasteleriaController : Controller
{
    public IActionResult Clientes()
    {
        return View();
    }
    public IActionResult Proveedores()
    {
        return View();
    }

    public IActionResult Index()
    {
        return View();
    }
}