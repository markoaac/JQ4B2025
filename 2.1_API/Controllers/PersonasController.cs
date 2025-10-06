using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using _2._1_API.models;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [ApiController]
    [Route("api/Personas")]
    public class PersonasController : ControllerBase
    {
        [HttpGet]
        public async Task<List<Persona>> getPersonas()
        {
            await Task.Delay(1000);
            return new List<Persona>
            {
                new Persona { Nombre = "Yahir", Edad = 23, Sexo = "H"},
                new Persona { Nombre = "Diego", Edad = 30, Sexo = "H"},
                new Persona { Nombre = "Estefani", Edad = 25, Sexo = "M"}
            };
        }
    }
}