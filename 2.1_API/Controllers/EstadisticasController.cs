using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using API.models;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EstadisticasController : ControllerBase
    {
        [HttpGet]
        public List<Estadistica> getEstadisticas()
        {
            List<Estadistica> list = new List<Estadistica>();
            int anio = 2018;
            for (int i = 0; i < 5; i++)
            {
                list.Add(new Estadistica
                {
                    Anio = anio,
                    Total = new Random().Next(1, 100)
                });
                anio++;
            }
            return list;
        }
    }
}