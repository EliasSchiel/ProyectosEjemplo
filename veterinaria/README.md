# Mimo Animal · Veterinaria y peluquería (demo)

Sitio de una veterinaria con baño y peluquería, hecho en **ASP.NET Core MVC (.NET 10)** con **EF Core + SQL Server**
y estilos con **Tailwind CSS**. Los turnos se **guardan en la base de datos** y después se abre WhatsApp con el mensaje armado.

> Sitio de demostración: el negocio, el equipo, los datos de contacto y las opiniones son ficticios.
> Las imágenes fueron generadas con Stitch y son provisorias.

## Cómo correrlo

Requisitos: SDK de .NET 10 y SQL Server LocalDB (viene con Visual Studio).

```bash
cd veterinaria/MimoAnimal

# 1. Herramienta de migraciones (una sola vez por PC)
dotnet tool install --global dotnet-ef --version 10.*

# 2. Crear la migración inicial (una sola vez)
dotnet ef migrations add Inicial

# 3. Correr el sitio (en desarrollo aplica las migraciones y crea la base sola)
dotnet run
```

Desde Visual Studio: **Consola del Administrador de paquetes** → `Add-Migration Inicial`, y después F5.

La base `MimoAnimal` se crea en LocalDB. Para ver los turnos guardados:
**Ver → Explorador de objetos de SQL Server → (localdb)\MSSQLLocalDB → MimoAnimal → Tablas → dbo.Turnos**.

### Estilos (solo si cambiás clases en las vistas)

El CSS compilado (`wwwroot/css/site.css`) está versionado, así que el sitio funciona sin Node.
Si agregás o cambiás clases de Tailwind en las vistas:

```bash
npm install          # una vez
npm run css:watch    # recompila mientras editás
npm run css:build    # versión final minificada
```

## Dónde se cambia cada cosa

| Quiero cambiar…                                   | Archivo                                   |
| ------------------------------------------------- | ----------------------------------------- |
| Nombre, WhatsApp, dirección, email, horarios      | `appsettings.json` → sección `Negocio`    |
| Cadena de conexión a la base                      | `appsettings.json` → `ConnectionStrings`  |
| Campos y reglas del formulario de turnos          | `Models/TurnoFormulario.cs`               |
| Opciones de mascota, servicio y franja horaria    | `Models/Enums.cs`                         |
| Texto del mensaje de WhatsApp                     | `Services/EnlaceWhatsApp.cs`              |
| Colores, tipografías, tamaños                     | `Styles/app.css` (bloque `@theme`)        |
| Comportamiento interactivo (menú, galería, etc.)  | `wwwroot/js/site.js`                      |
| Imágenes                                          | `wwwroot/img/` (mismo nombre = reemplazo) |

## Cómo está armado

```
MimoAnimal/
├─ Program.cs                    → servicios (EF Core, opciones, WhatsApp), cultura es-AR, rutas
├─ appsettings.json              → conexión a SQL Server y datos del negocio
├─ Controllers/
│  ├─ HomeController.cs          → /            (inicio)
│  ├─ ServiciosController.cs     → /servicios   (atención veterinaria)
│  ├─ PeluqueriaController.cs    → /peluqueria  (baño y peluquería + armador de turno)
│  └─ TurnosController.cs        → /turnos      (formulario, guardado y confirmación)
├─ Models/
│  ├─ Turno.cs                   → entidad que se guarda en la base
│  ├─ TurnoFormulario.cs         → ViewModel del formulario + validaciones
│  └─ Enums.cs                   → TipoMascota, ServicioTurno, FranjaHoraria, EstadoTurno
├─ Data/AppDbContext.cs          → DbSet<Turno>, enums guardados como texto
├─ Options/NegocioOptions.cs     → mapea la sección "Negocio" de appsettings.json
├─ Services/
│  ├─ EnlaceWhatsApp.cs          → arma los links wa.me con el mensaje
│  ├─ HoraArgentina.cs           → fecha de hoy en Argentina (el servidor puede estar en UTC)
│  └─ EnumExtensions.cs          → .Texto() devuelve el [Display(Name)] de un enum
├─ Views/
│  ├─ Shared/_Layout.cshtml      → encabezado, menú (marca la sección activa) y pie
│  ├─ Shared/_FormularioTurno.cshtml → formulario reutilizado en inicio y /turnos
│  ├─ Shared/_Contacto.cshtml    → contacto y ubicación, reutilizado en inicio y /turnos
│  ├─ Home, Servicios, Peluqueria, Turnos → una vista por página
│  └─ Turnos/Confirmacion.cshtml → resumen del turno y salida a WhatsApp
├─ Styles/app.css                → fuente de Tailwind (tokens del design system de Stitch)
└─ wwwroot/                      → css compilado, js, imágenes
```

### Cómo viaja un turno

1. **Formulario** (`_FormularioTurno.cshtml`): usa tag helpers (`asp-for`) sobre `TurnoFormulario`.
   Las validaciones de `[Required]`, `[StringLength]` y `[RegularExpression]` también corren en el navegador
   con jQuery Validation (`_ValidationScriptsPartial`).
2. **POST `/turnos`** (`TurnosController.Index`): ASP.NET valida el modelo, incluidas las reglas de fecha de
   `TurnoFormulario.Validate` (no en el pasado, hasta 60 días, sin domingos, sábados sin franja tarde).
   Si algo falla, vuelve la misma vista con los errores al lado de cada campo.
3. **Guardado**: `TurnoFormulario.ANuevoTurno()` crea la entidad `Turno` (estado `Pendiente`) y EF Core la guarda.
4. **Confirmación** (`/turnos/confirmacion?codigo=…`): se busca el turno por su `Codigo` (un GUID, no el Id,
   para que no se puedan ver turnos ajenos), `EnlaceWhatsApp.ParaTurno()` arma el mensaje con el N.º de solicitud
   y `site.js` abre WhatsApp a los 1,5 segundos. Si no se abre, queda el botón.

### Otras conexiones entre páginas

- **Armador de baño** (`/peluqueria`): `site.js` actualiza el resumen y el link de "Continuar con el turno"
  con `?servicio=BanoYPeluqueria&mascota=…&detalle=…`. `TurnosController.Index` (GET) recibe esos parámetros,
  precarga el formulario y muestra la selección. El detalle se guarda en la columna `Detalle`.
- **Botones de servicios en el inicio**: los que tienen `data-service-select` cambian el `<select>` de servicio
  del formulario de la misma página.
- **Datos del negocio**: `_ViewImports.cshtml` inyecta `NegocioOptions` (como `Negocio`) y `EnlaceWhatsApp`
  (como `WhatsApp`) en todas las vistas, así no hay datos de contacto escritos a mano en el HTML.

## Producción

- Cadena de conexión: no la pongas en `appsettings.json`. Usá la variable de entorno
  `ConnectionStrings__DefaultConnection` del hosting (por ejemplo MonsterASP).
- Las migraciones se aplican solas solo en desarrollo. En producción: `dotnet ef database update`
  apuntando a esa base, o un script con `dotnet ef migrations script`.

## Próxima etapa sugerida

Panel de administración con ASP.NET Core Identity para ver los turnos, confirmarlos o cancelarlos
(el campo `Estado` ya existe) y editar servicios y equipo desde el sitio.
