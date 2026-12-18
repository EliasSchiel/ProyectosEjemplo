using Microsoft.EntityFrameworkCore;
using MimoAnimal.Models;

namespace MimoAnimal.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Turno> Turnos => Set<Turno>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Turno>(turno =>
        {
            turno.HasIndex(t => t.Codigo).IsUnique();
            turno.HasIndex(t => t.CreadoEnUtc);

            // Los enums se guardan como texto ("BanoYPeluqueria", "Pendiente"...) en lugar de números.
            turno.Property(t => t.TipoMascota).HasConversion<string>().HasMaxLength(20);
            turno.Property(t => t.Servicio).HasConversion<string>().HasMaxLength(30);
            turno.Property(t => t.Franja).HasConversion<string>().HasMaxLength(20);
            turno.Property(t => t.Estado).HasConversion<string>().HasMaxLength(20);
        });
    }
}
