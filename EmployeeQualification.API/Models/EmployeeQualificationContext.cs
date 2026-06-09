using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace EmployeeQualification.API.Models;

public partial class EmployeeQualificationContext : DbContext
{
    public EmployeeQualificationContext()
    {
    }

    public EmployeeQualificationContext(DbContextOptions<EmployeeQualificationContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Employee> Employees { get; set; }

    public virtual DbSet<EmployeeQualification> EmployeeQualifications { get; set; }

    public virtual DbSet<Qualification> Qualifications { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Employee>(entity =>
        {
            entity.ToTable("Employee");

            entity.Property(e => e.Email)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.FirstName).HasMaxLength(250);
            entity.Property(e => e.Gender).HasMaxLength(50);
            entity.Property(e => e.LastName).HasMaxLength(250);
            entity.Property(e => e.MiddleName).HasMaxLength(250);
        });

        modelBuilder.Entity<EmployeeQualification>(entity =>
        {
            entity.ToTable("EmployeeQualification");

            entity.Property(e => e.City).HasMaxLength(250);
            entity.Property(e => e.Institution).HasMaxLength(250);

            entity.HasOne(d => d.Employee).WithMany(p => p.EmployeeQualifications)
                .HasForeignKey(d => d.EmployeeId)
                .HasConstraintName("FK_EmployeeQualification_Employee");

            entity.HasOne(d => d.Qualification).WithMany(p => p.EmployeeQualifications)
                .HasForeignKey(d => d.QualificationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_EmployeeQualification_Qualification");
        });

        modelBuilder.Entity<Qualification>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_QualificationType");

            entity.ToTable("Qualification");

            entity.Property(e => e.Code).HasMaxLength(100);
            entity.Property(e => e.Name).HasMaxLength(250);
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
