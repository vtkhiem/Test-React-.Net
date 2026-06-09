using EmployeeQualification.API.DTOs.Qualifications;

namespace EmployeeQualification.API.DTOs.Employees
{
    public class EmployeeDetailResponse
    {
        public int Id { get; set; }
        public string FirstName { get; set; } = null!;
        public string? MiddleName { get; set; }
        public string LastName { get; set; } = null!;
        public string? Gender { get; set; }
        public DateOnly BirthDate { get; set; }
        public string? Email { get; set; }
        public string? Note { get; set; }

        // ĐỔI Ở ĐÂY: Dùng cái DTO đầy đủ trường dành riêng cho Nhân viên
        public List<EmployeeQualificationResponse> Qualifications { get; set; } = [];
    }
}