namespace EmployeeQualification.API.DTOs.Qualifications
{
    public class EmployeeQualificationResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!; // Tên bằng cấp (Lấy từ bảng Qualification)
        public string Code { get; set; } = null!; // Mã bằng cấp (Lấy từ bảng Qualification)
        public string Institution { get; set; } = null!; // Nơi cấp (Lấy từ bảng trung gian)
        public string? City { get; set; } // Thành phố (Lấy từ bảng trung gian)
        public DateOnly? ValidFrom { get; set; } // Ngày hiệu lực
        public DateOnly? ValidTo { get; set; } // Ngày hết hạn
    }
}