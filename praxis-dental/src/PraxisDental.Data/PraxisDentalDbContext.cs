using Microsoft.EntityFrameworkCore;
using PraxisDental.Data.Entities;

namespace PraxisDental.Data;

/// <summary>
/// EF Core (SQLite, offline-first) context for Praxis Dental. Money is stored as integer cents
/// (long), enums are persisted as strings, every entity carries audit + sync + concurrency columns.
/// </summary>
public class PraxisDentalDbContext : DbContext
{
    public PraxisDentalDbContext(DbContextOptions<PraxisDentalDbContext> options) : base(options)
    {
    }

    /// <summary>Default SQLite connection string for the embedded local store.</summary>
    public static string DefaultConnectionString() => "Data Source=praxisdental.db";

    // Core
    public DbSet<Patient> Patients => Set<Patient>();
    public DbSet<MedicalAidMembership> MedicalAidMemberships => Set<MedicalAidMembership>();
    public DbSet<Provider> Providers => Set<Provider>();
    public DbSet<Chair> Chairs => Set<Chair>();
    public DbSet<AppointmentType> AppointmentTypes => Set<AppointmentType>();
    public DbSet<Appointment> Appointments => Set<Appointment>();
    public DbSet<TreatmentPlan> TreatmentPlans => Set<TreatmentPlan>();
    public DbSet<TreatmentPlanItem> TreatmentPlanItems => Set<TreatmentPlanItem>();
    public DbSet<ClinicalNote> ClinicalNotes => Set<ClinicalNote>();
    public DbSet<ToothChartEntry> ToothChartEntries => Set<ToothChartEntry>();

    // Billing / claims
    public DbSet<ProcedureCode> ProcedureCodes => Set<ProcedureCode>();
    public DbSet<Icd10Code> Icd10Codes => Set<Icd10Code>();
    public DbSet<SchemeTariff> SchemeTariffs => Set<SchemeTariff>();
    public DbSet<Claim> Claims => Set<Claim>();
    public DbSet<ClaimLine> ClaimLines => Set<ClaimLine>();
    public DbSet<Invoice> Invoices => Set<Invoice>();
    public DbSet<InvoiceLine> InvoiceLines => Set<InvoiceLine>();
    public DbSet<Payment> Payments => Set<Payment>();

    // Compliance
    public DbSet<ConsentRecord> ConsentRecords => Set<ConsentRecord>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    // Auth
    public DbSet<AppUser> AppUsers => Set<AppUser>();

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        if (!optionsBuilder.IsConfigured)
        {
            optionsBuilder.UseSqlite(DefaultConnectionString());
        }
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // ---- Conventions applied to every BaseEntity-derived type ----
        foreach (var entityType in modelBuilder.Model.GetEntityTypes())
        {
            if (!typeof(BaseEntity).IsAssignableFrom(entityType.ClrType))
                continue;

            var b = modelBuilder.Entity(entityType.ClrType);
            b.HasKey(nameof(BaseEntity.Id));

            // Optimistic concurrency token. SQLite has no native rowversion, so use a
            // byte[] concurrency token EF maintains client-side.
            b.Property(nameof(BaseEntity.RowVersion))
                .IsRowVersion()
                .IsConcurrencyToken();

            b.Property(nameof(BaseEntity.SyncState)).HasConversion<string>().HasMaxLength(20);
            b.Property(nameof(BaseEntity.LocalUuid));
            b.HasIndex(nameof(BaseEntity.LocalUuid));
            b.HasIndex(nameof(BaseEntity.SyncState));
        }

        // ---- Enum-to-string conversions ----
        modelBuilder.Entity<Patient>().Property(p => p.Language).HasConversion<string>().HasMaxLength(4);
        modelBuilder.Entity<MedicalAidMembership>().Property(m => m.EligibilityTier).HasConversion<string>().HasMaxLength(4);
        modelBuilder.Entity<Provider>().Property(p => p.ProviderType).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<Appointment>().Property(a => a.Status).HasConversion<string>().HasMaxLength(30);
        modelBuilder.Entity<TreatmentPlan>().Property(t => t.Status).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<ToothChartEntry>().Property(t => t.Status).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<Claim>().Property(c => c.Status).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<Invoice>().Property(i => i.Status).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<Payment>().Property(p => p.Method).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<Payment>().Property(p => p.State).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<ConsentRecord>().Property(c => c.Type).HasConversion<string>().HasMaxLength(30);
        modelBuilder.Entity<ConsentRecord>().Property(c => c.Language).HasConversion<string>().HasMaxLength(4);
        modelBuilder.Entity<AppUser>().Property(u => u.Role).HasConversion<string>().HasMaxLength(20);

        // ---- Patient ----
        modelBuilder.Entity<Patient>(e =>
        {
            e.HasIndex(p => p.SaIdNumber);
            e.HasIndex(p => p.PassportNumber);
            e.HasIndex(p => p.MobileNumber);
            e.Property(p => p.FirstName).HasMaxLength(100);
            e.Property(p => p.LastName).HasMaxLength(100);
            e.Property(p => p.SaIdNumber).HasMaxLength(13);
            e.HasMany(p => p.MedicalAidMemberships).WithOne(m => m.Patient!)
                .HasForeignKey(m => m.PatientId).OnDelete(DeleteBehavior.Cascade);
        });

        // ---- Provider ----
        modelBuilder.Entity<Provider>(e =>
        {
            e.HasIndex(p => p.PracticeNumber);
            e.HasIndex(p => p.HpcsaNumber);
        });

        // ---- Appointment ----
        modelBuilder.Entity<Appointment>(e =>
        {
            e.HasIndex(a => new { a.ProviderId, a.StartUtc });
            e.HasIndex(a => new { a.ChairId, a.StartUtc });
            e.HasIndex(a => a.PatientId);
            e.HasOne(a => a.Patient).WithMany(p => p!.Appointments)
                .HasForeignKey(a => a.PatientId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(a => a.Provider).WithMany(p => p!.Appointments)
                .HasForeignKey(a => a.ProviderId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(a => a.Chair).WithMany(c => c!.Appointments)
                .HasForeignKey(a => a.ChairId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(a => a.AppointmentType).WithMany(t => t!.Appointments)
                .HasForeignKey(a => a.AppointmentTypeId).OnDelete(DeleteBehavior.SetNull);
        });

        // ---- TreatmentPlan / items ----
        modelBuilder.Entity<TreatmentPlan>()
            .HasMany(t => t.Items).WithOne(i => i.TreatmentPlan!)
            .HasForeignKey(i => i.TreatmentPlanId).OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<TreatmentPlanItem>(e =>
        {
            e.HasOne(i => i.ProcedureCode).WithMany()
                .HasForeignKey(i => i.ProcedureCodeId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(i => i.Icd10Code).WithMany()
                .HasForeignKey(i => i.Icd10CodeId).OnDelete(DeleteBehavior.Restrict);
        });

        // ---- ClinicalNote (append-only) ----
        modelBuilder.Entity<ClinicalNote>(e =>
        {
            e.HasIndex(n => n.PatientId);
            e.HasOne(n => n.Patient).WithMany(p => p!.ClinicalNotes)
                .HasForeignKey(n => n.PatientId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(n => n.Appointment).WithMany()
                .HasForeignKey(n => n.AppointmentId).OnDelete(DeleteBehavior.SetNull);
        });

        // ---- ToothChartEntry ----
        modelBuilder.Entity<ToothChartEntry>(e =>
        {
            e.HasIndex(t => t.PatientId);
            e.HasOne(t => t.Patient).WithMany(p => p!.ToothChartEntries)
                .HasForeignKey(t => t.PatientId).OnDelete(DeleteBehavior.Cascade);
        });

        // ---- Codes ----
        modelBuilder.Entity<ProcedureCode>().HasIndex(p => p.Code).IsUnique();
        modelBuilder.Entity<Icd10Code>().HasIndex(i => i.Code).IsUnique();

        // ---- SchemeTariff (versioned) ----
        modelBuilder.Entity<SchemeTariff>(e =>
        {
            e.HasIndex(s => new { s.Scheme, s.ProcedureCodeId, s.Version });
            e.HasOne(s => s.ProcedureCode).WithMany()
                .HasForeignKey(s => s.ProcedureCodeId).OnDelete(DeleteBehavior.Restrict);
        });

        // ---- Claim / lines ----
        modelBuilder.Entity<Claim>(e =>
        {
            e.HasIndex(c => c.PatientId);
            e.HasIndex(c => c.Status);
            e.HasOne(c => c.Patient).WithMany()
                .HasForeignKey(c => c.PatientId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(c => c.Provider).WithMany()
                .HasForeignKey(c => c.ProviderId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(c => c.MedicalAidMembership).WithMany()
                .HasForeignKey(c => c.MedicalAidMembershipId).OnDelete(DeleteBehavior.SetNull);
            e.HasMany(c => c.Lines).WithOne(l => l.Claim!)
                .HasForeignKey(l => l.ClaimId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ClaimLine>(e =>
        {
            e.HasOne(l => l.ProcedureCode).WithMany()
                .HasForeignKey(l => l.ProcedureCodeId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(l => l.Icd10Code).WithMany()
                .HasForeignKey(l => l.Icd10CodeId).OnDelete(DeleteBehavior.Restrict);
        });

        // ---- Invoice / lines / payments ----
        modelBuilder.Entity<Invoice>(e =>
        {
            e.HasIndex(i => i.InvoiceNumber).IsUnique();
            e.HasIndex(i => i.PatientId);
            e.HasOne(i => i.Patient).WithMany(p => p!.Invoices)
                .HasForeignKey(i => i.PatientId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(i => i.Claim).WithMany()
                .HasForeignKey(i => i.ClaimId).OnDelete(DeleteBehavior.SetNull);
            e.HasMany(i => i.Lines).WithOne(l => l.Invoice!)
                .HasForeignKey(l => l.InvoiceId).OnDelete(DeleteBehavior.Cascade);
            e.HasMany(i => i.Payments).WithOne(p => p.Invoice!)
                .HasForeignKey(p => p.InvoiceId).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<InvoiceLine>(e =>
        {
            e.HasOne(l => l.ProcedureCode).WithMany()
                .HasForeignKey(l => l.ProcedureCodeId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(l => l.Icd10Code).WithMany()
                .HasForeignKey(l => l.Icd10CodeId).OnDelete(DeleteBehavior.Restrict);
        });

        // ---- Payment (idempotent) ----
        modelBuilder.Entity<Payment>(e =>
        {
            e.HasIndex(p => p.IdempotencyKey).IsUnique();
            e.HasIndex(p => p.GatewayRef);
            e.Property(p => p.IdempotencyKey).HasMaxLength(64);
        });

        // ---- ConsentRecord ----
        modelBuilder.Entity<ConsentRecord>(e =>
        {
            e.HasIndex(c => new { c.PatientId, c.Type });
            e.HasOne(c => c.Patient).WithMany(p => p!.ConsentRecords)
                .HasForeignKey(c => c.PatientId).OnDelete(DeleteBehavior.Cascade);
        });

        // ---- AuditLog ----
        modelBuilder.Entity<AuditLog>(e =>
        {
            e.HasIndex(a => new { a.Entity, a.EntityId });
            e.HasIndex(a => a.Utc);
        });

        // ---- AppUser ----
        modelBuilder.Entity<AppUser>(e =>
        {
            e.HasIndex(u => u.Email).IsUnique();
            e.Property(u => u.Email).HasMaxLength(256);
        });
    }
}
