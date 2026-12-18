using System.ComponentModel.DataAnnotations;

namespace MimoAnimal.Models;

/// <summary>
/// Turno solicitado desde el sitio. Es la entidad que se guarda en la base de datos.
/// Lo que el usuario completa llega primero a <see cref="TurnoFormulario"/> y el controlador lo copia acá.
/// </summary>
public class Turno
{
    public int Id { get; set; }

    /// <summary>
    /// Identificador público del turno. La página de confirmación usa este código y no el Id,
    /// para que nadie pueda ver turnos ajenos cambiando un número en la URL.
    /// </summary>
    public Guid Codigo { get; set; } = Guid.NewGuid();

    [MaxLength(80)]
    public string NombreDueno { get; set; } = string.Empty;

    [MaxLength(60)]
    public string NombreMascota { get; set; } = string.Empty;

    public TipoMascota TipoMascota { get; set; }

    public ServicioTurno Servicio { get; set; }

    /// <summary>Detalle armado en la página de baño y peluquería (tamaño, tipo de cuidado y duración).</summary>
    [MaxLength(200)]
    public string? Detalle { get; set; }

    public DateOnly? FechaPreferida { get; set; }

    public FranjaHoraria Franja { get; set; }

    [MaxLength(30)]
    public string Telefono { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Mensaje { get; set; }

    public EstadoTurno Estado { get; set; } = EstadoTurno.Pendiente;

    public DateTime CreadoEnUtc { get; set; } = DateTime.UtcNow;
}
