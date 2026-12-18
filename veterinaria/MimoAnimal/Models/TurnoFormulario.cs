using System.ComponentModel.DataAnnotations;
using MimoAnimal.Services;

namespace MimoAnimal.Models;

/// <summary>
/// ViewModel del formulario de turnos. Contiene solo lo que el usuario puede completar
/// y las reglas de validación. Las mismas reglas se aplican en el navegador (jQuery Validation)
/// y en el servidor (ModelState), así que nunca se guarda un turno inválido.
/// </summary>
public class TurnoFormulario : IValidatableObject
{
    [Display(Name = "Nombre del dueño")]
    [Required(ErrorMessage = "Escribí tu nombre.")]
    [StringLength(80, MinimumLength = 2, ErrorMessage = "El nombre debe tener entre {2} y {1} caracteres.")]
    public string NombreDueno { get; set; } = string.Empty;

    [Display(Name = "Nombre de la mascota")]
    [Required(ErrorMessage = "Contanos cómo se llama tu mascota.")]
    [StringLength(60, ErrorMessage = "El nombre puede tener hasta {1} caracteres.")]
    public string NombreMascota { get; set; } = string.Empty;

    [Display(Name = "Tipo de mascota")]
    public TipoMascota TipoMascota { get; set; } = TipoMascota.Perro;

    [Display(Name = "Servicio")]
    public ServicioTurno Servicio { get; set; } = ServicioTurno.ConsultaVeterinaria;

    [StringLength(200)]
    public string? Detalle { get; set; }

    [Display(Name = "Fecha preferida")]
    [DataType(DataType.Date)]
    public DateOnly? FechaPreferida { get; set; }

    [Display(Name = "Franja horaria preferida")]
    public FranjaHoraria Franja { get; set; } = FranjaHoraria.Manana;

    [Display(Name = "Teléfono de contacto")]
    [Required(ErrorMessage = "Necesitamos un teléfono para confirmarte el turno.")]
    [RegularExpression(@"^[0-9+()\s-]{8,20}$", ErrorMessage = "Escribí un teléfono válido, por ejemplo +54 9 11 5555-1234.")]
    public string Telefono { get; set; } = string.Empty;

    [Display(Name = "Mensaje adicional")]
    [StringLength(500, ErrorMessage = "El mensaje puede tener hasta {1} caracteres.")]
    public string? Mensaje { get; set; }

    /// <summary>Reglas que dependen de la fecha (se ejecutan en el servidor).</summary>
    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (FechaPreferida is not DateOnly fecha)
            yield break;

        var hoy = HoraArgentina.Hoy();

        if (fecha < hoy)
            yield return new ValidationResult("La fecha no puede ser anterior a hoy.", [nameof(FechaPreferida)]);
        else if (fecha > hoy.AddDays(60))
            yield return new ValidationResult("Podés pedir turnos con hasta 60 días de anticipación.", [nameof(FechaPreferida)]);
        else if (fecha.DayOfWeek == DayOfWeek.Sunday)
            yield return new ValidationResult("Los domingos no atendemos. Elegí otro día.", [nameof(FechaPreferida)]);
        else if (fecha.DayOfWeek == DayOfWeek.Saturday && Franja == FranjaHoraria.Tarde)
            yield return new ValidationResult("Los sábados atendemos de 10 a 15 h. Elegí la franja de mañana o mediodía.", [nameof(Franja)]);
    }

    /// <summary>Copia los datos del formulario a una entidad nueva lista para guardar.</summary>
    public Turno ANuevoTurno() => new()
    {
        NombreDueno = NombreDueno.Trim(),
        NombreMascota = NombreMascota.Trim(),
        TipoMascota = TipoMascota,
        Servicio = Servicio,
        Detalle = string.IsNullOrWhiteSpace(Detalle) ? null : Detalle.Trim(),
        FechaPreferida = FechaPreferida,
        Franja = Franja,
        Telefono = Telefono.Trim(),
        Mensaje = string.IsNullOrWhiteSpace(Mensaje) ? null : Mensaje.Trim(),
    };
}
