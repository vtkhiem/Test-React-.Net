using System;
using System.Collections.Generic;

namespace EmployeeQualification.API.Models;

public partial class Employee
{
    public int Id { get; set; }

    public string FirstName { get; set; } = null!;

    public string? MiddleName { get; set; }

    public string LastName { get; set; } = null!;

    public string? Gender { get; set; }

    public DateOnly BirthDate { get; set; }

    public string? Email { get; set; }

    public string? Note { get; set; }

    public virtual ICollection<EmployeeQualification> EmployeeQualifications { get; set; } = new List<EmployeeQualification>();
}
