using System.Globalization;
using Microsoft.AspNetCore.Localization;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using MimoAnimal.Data;
using MimoAnimal.Options;
using MimoAnimal.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllersWithViews();
builder.Services.AddRouting(o => o.LowercaseUrls = true);

// Base de datos (SQL Server). La cadena de conexión está en appsettings.json → ConnectionStrings:DefaultConnection.
builder.Services.AddDbContext<AppDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Datos del negocio (sección "Negocio" de appsettings.json), disponibles para inyectar en controladores y vistas.
builder.Services.Configure<NegocioOptions>(builder.Configuration.GetSection(NegocioOptions.Seccion));
builder.Services.AddSingleton(sp => sp.GetRequiredService<IOptions<NegocioOptions>>().Value);
builder.Services.AddSingleton<EnlaceWhatsApp>();

var app = builder.Build();

// En desarrollo, aplica las migraciones pendientes al arrancar (crea la base si no existe).
if (app.Environment.IsDevelopment())
{
    using var scope = app.Services.CreateScope();
    scope.ServiceProvider.GetRequiredService<AppDbContext>().Database.Migrate();
}
else
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

// Español de Argentina para fechas, números y mensajes.
var argentina = new CultureInfo("es-AR");
app.UseRequestLocalization(new RequestLocalizationOptions
{
    DefaultRequestCulture = new RequestCulture(argentina),
    SupportedCultures = [argentina],
    SupportedUICultures = [argentina],
});

app.UseHttpsRedirection();
app.UseRouting();

app.UseAuthorization();

app.MapStaticAssets();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();

app.Run();
