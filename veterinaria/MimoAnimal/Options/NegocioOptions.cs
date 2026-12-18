namespace MimoAnimal.Options;

/// <summary>
/// Datos del negocio que se muestran en el sitio. Se cargan desde la sección "Negocio" de appsettings.json,
/// así que para adaptar el sitio a otra veterinaria no hace falta tocar las vistas.
/// </summary>
public class NegocioOptions
{
    public const string Seccion = "Negocio";

    public string Nombre { get; set; } = "Mimo Animal";

    /// <summary>Solo números, con 54 + 9 + código de área (sin 0 ni 15). Se usa para armar los links de wa.me.</summary>
    public string WhatsApp { get; set; } = string.Empty;

    public string WhatsAppVisible { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Direccion { get; set; } = string.Empty;
    public string DireccionCorta { get; set; } = string.Empty;
    public string Zona { get; set; } = string.Empty;
    public string ReferenciaUbicacion { get; set; } = string.Empty;
    public string MapaUrl { get; set; } = string.Empty;
    public string InstagramUrl { get; set; } = string.Empty;
    public string Horarios { get; set; } = string.Empty;
}
