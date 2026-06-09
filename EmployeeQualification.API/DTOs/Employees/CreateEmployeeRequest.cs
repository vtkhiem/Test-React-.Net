// DTOs/Employees/CreateEmployeeRequest.cs
using System.ComponentModel.DataAnnotations;

namespace EmployeeQualification.API.DTOs.Employees
{
    public class CreateEmployeeRequest
    {
        [Required(ErrorMessage = "Tên nhân viên (FirstName) là bắt buộc.")]
        [StringLength(20, ErrorMessage = "Tên nhân viên không được vượt quá {1} ký tự.")]
        public string FirstName { get; set; } = null!;

        [StringLength(100, ErrorMessage = "Tên đệm nhân viên không được vượt quá {1} ký tự.")]
        public string? MiddleName { get; set; } // Đã bỏ = null!; vì trường này cho phép null

        [Required(ErrorMessage = "Họ nhân viên (LastName) là bắt buộc.")]
        [StringLength(100, ErrorMessage = "Họ nhân viên không được vượt quá {1} ký tự.")]
        public string LastName { get; set; } = null!;

        public string? Gender { get; set; }

        [Required(ErrorMessage = "Ngày sinh là bắt buộc.")]
        public DateOnly BirthDate { get; set; }

        [EmailAddress(ErrorMessage = "Định dạng Email không hợp lệ.")]
        public string? Email { get; set; } // Thêm vào để khớp với Model (nếu Form cần nhập)

        public string? Note { get; set; }
    }
}