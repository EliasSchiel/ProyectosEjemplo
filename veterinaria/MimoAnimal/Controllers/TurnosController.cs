using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MimoAnimal.Data;
using MimoAnimal.Models;
using MimoAnimal.Services;

namespace MimoAnimal.Controllers;

/// <summary>
/// Flujo de turnos:
/// 1. GET  /turnos              → muestra el formulario (puede venir precargado desde otras páginas).
/// 2. POST /turnos              → valida, guarda el turno en la base y redirige a la confirmación.
/// 3. GET  /turnos/confirmacion → muestra el resumen y abre WhatsApp con el mensaje armado.
/// </summary>
public class TurnosController(AppDbContext db, EnlaceWhatsApp whatsApp, ILogger<TurnosController> logger) : Controller
{
    [HttpGet]
    public IActionResult Index(ServicioTurno? servicio, TipoMascota? mascota, string? detalle)
    {
        var formulario = new TurnoFormulario();
        if (servicio is not null) formulario.Servicio = servicio.Value;
        if (mascota is not null) formulario.TipoMascota = mascota.Value;
        if (!string.IsNullOrWhiteSpace(detalle))
            formulario.Detalle = detalle.Length > 200 ? detalle[..200] : detalle;

        return View(formulario);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Index(TurnoFormulario formulario)
    {
        if (!ModelState.IsValid)
            return View(formulario);

        var turno = formulario.ANuevoTurno();
        db.Turnos.Add(turno);
        await db.SaveChangesAsync();

        logger.LogInformation("Nuevo turno {Id} para {Mascota} ({Servicio})", turno.Id, turno.NombreMascota, turno.Servicio);

        return RedirectToAction(nameof(Confirmacion), new { codigo = turno.Codigo });
    }

    [HttpGet]
    public async Task<IActionResult> Confirmacion(Guid codigo)
    {
        var turno = await db.Turnos.AsNoTracking().FirstOrDefaultAsync(t => t.Codigo == codigo);
        if (turno is null)
            return RedirectToAction(nameof(Index));

        ViewData["WhatsAppUrl"] = whatsApp.ParaTurno(turno);
        return View(turno);
    }
}
