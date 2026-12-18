using System.ComponentModel.DataAnnotations;

namespace MimoAnimal.Models;

// Los [Display(Name = ...)] son los textos que ve el usuario en los <select> y en el mensaje de WhatsApp.
// En la base de datos se guardan como texto (ver AppDbContext) para que se lean fácil desde SQL Server.

public enum TipoMascota
{
    [Display(Name = "Perro")] Perro,
    [Display(Name = "Gato")] Gato,
    [Display(Name = "Otro")] Otro,
}

public enum ServicioTurno
{
    [Display(Name = "Consulta veterinaria")] ConsultaVeterinaria,
    [Display(Name = "Baño y peluquería")] BanoYPeluqueria,
}

public enum FranjaHoraria
{
    [Display(Name = "Mañana (9:30 a 12:30)")] Manana,
    [Display(Name = "Mediodía (12:30 a 15:30)")] Mediodia,
    [Display(Name = "Tarde (15:30 a 19:30)")] Tarde,
}

public enum EstadoTurno
{
    Pendiente,
    Confirmado,
    Cancelado,
}
