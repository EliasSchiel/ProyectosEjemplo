using Microsoft.AspNetCore.Mvc;

namespace MimoAnimal.Controllers;

/// <summary>Página de atención veterinaria (/servicios).</summary>
public class ServiciosController : Controller
{
    public IActionResult Index() => View();
}
