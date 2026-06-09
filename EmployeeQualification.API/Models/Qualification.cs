using System;
using System.Collections.Generic;

namespace EmployeeQualification.API.Models;

public partial class Qualification
{
    public int Id { get; set; }

    public string? Name { get; set; }

    public string? Code { get; set; }

    public virtual ICollection<EmployeeQualification> EmployeeQualifications { get; set; } = new List<EmployeeQualification>();
}
