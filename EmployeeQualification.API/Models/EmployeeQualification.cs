using System;
using System.Collections.Generic;

namespace EmployeeQualification.API.Models;

public partial class EmployeeQualification
{
    public int Id { get; set; }

    public int? EmployeeId { get; set; }

    public int QualificationId { get; set; }

    public string Institution { get; set; } = null!;

    public string? City { get; set; }

    public DateOnly? ValidFrom { get; set; }

    public DateOnly? ValidTo { get; set; }

    public string? Note { get; set; }

    public virtual Employee? Employee { get; set; }

    public virtual Qualification? Qualification { get; set; } = null!;
}
