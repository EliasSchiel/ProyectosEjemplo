using System.Globalization;
using MimoAnimal.Models;
using MimoAnimal.Options;

namespace MimoAnimal.Services;

/// <summary>
/// Arma los links de WhatsApp (wa.me) con el mensaje ya escrito.
/// Se registra como singleton en Program.cs y se inyecta en controladores y vistas.
/// </summary>
public class EnlaceWhatsApp(NegocioOptions negocio)
{
    private static readonly CultureInfo Argentina = CultureInfo.GetCultureInfo("es-AR");

    public string Con(string texto) =>
        $"https://wa.me/{negocio.WhatsApp}?text={Uri.EscapeDataString(texto)}";

    public string Consulta() => Con($"¡Hola {negocio.Nombre}! Tengo una consulta.");

    public string ParaTurno(Turno turno)
    {
        var fecha = turno.FechaPreferida is DateOnly f
            ? f.ToString("dddd d 'de' MMMM", Argentina)
            : "a coordinar";

        var lineas = new List<string>
        {
            $"¡Hola {negocio.Nombre}! Quiero solicitar un turno.",
            "",
            $"*Solicitud N.º* {turno.Id}",
            $"*Dueño/a:* {turno.NombreDueno}",
            $"*Mascota:* {turno.NombreMascota} ({turno.TipoMascota.Texto()})",
            $"*Servicio:* {turno.Servicio.Texto()}",
        };
        if (!string.IsNullOrWhiteSpace(turno.Detalle))
            lineas.Add($"*Detalle:* {turno.Detalle}");
        lineas.Add($"*Fecha preferida:* {fecha}");
        lineas.Add($"*Franja:* {turno.Franja.Texto()}");
        lineas.Add($"*Teléfono:* {turno.Telefono}");
        if (!string.IsNullOrWhiteSpace(turno.Mensaje))
            lineas.AddRange(["", turno.Mensaje]);

        return Con(string.Join('\n', lineas));
    }
}
