using Microsoft.AspNetCore.Mvc;

namespace MimoAnimal.Controllers;

/// <summary>Página de baño y peluquería con el armador de turno (/peluqueria).</summary>
public class PeluqueriaController : Controller
{
    public IActionResult Index() => View();
}
