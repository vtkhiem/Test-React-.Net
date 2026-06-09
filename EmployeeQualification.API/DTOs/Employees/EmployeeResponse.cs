namespace EmployeeQualification.API.DTOs.Employees
{
    public class EmployeeResponse
    {
        public int Id { get; set; }
        public string FirstName { get; set; } = null!;
        public string? MiddleName { get; set; }
        public string LastName { get; set; } = null!;
        public string? Gender { get; set; }
        public DateOnly BirthDate { get; set; }
        public string? Email { get; set; }
        public string? Note { get; set; }
    }
}
