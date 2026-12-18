namespace MimoAnimal.Services;

/// <summary>
/// El servidor puede estar en otra zona horaria (los hostings suelen usar UTC).
/// Para validar "no se puede pedir turno para ayer" usamos siempre la fecha de Argentina.
/// </summary>
public static class HoraArgentina
{
    private static readonly TimeZoneInfo Zona = BuscarZona();

    public static DateTime Ahora() => TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, Zona);

    public static DateOnly Hoy() => DateOnly.FromDateTime(Ahora());

    private static TimeZoneInfo BuscarZona()
    {
        // "America/Argentina/Buenos_Aires" es el id IANA (Linux y Windows con .NET 6+).
        // "Argentina Standard Time" es el id clásico de Windows, por si el primero no existe.
        foreach (var id in new[] { "America/Argentina/Buenos_Aires", "Argentina Standard Time" })
        {
            try { return TimeZoneInfo.FindSystemTimeZoneById(id); }
            catch (TimeZoneNotFoundException) { }
            catch (InvalidTimeZoneException) { }
        }
        return TimeZoneInfo.CreateCustomTimeZone("ART", TimeSpan.FromHours(-3), "Argentina", "Argentina");
    }
}
