using System.ComponentModel.DataAnnotations;

namespace EmployeeQualification.API.DTOs.Qualifications
{
    public class CreateEmployeeQualificationRequest
    {
        [Required(ErrorMessage = "EmployeeId là bắt buộc.")]
        public int? EmployeeId { get; set; }

        [Required(ErrorMessage = "QualificationId là bắt buộc.")]
        [Range(1, int.MaxValue, ErrorMessage = "QualificationId không hợp lệ.")]
        public int QualificationId { get; set; }

        [Required(ErrorMessage = "Institution là bắt buộc và không được để trống.")]
        public string Institution { get; set; } = null!;

        public string City { get; set; } = null!;

        public DateOnly ValidFrom { get; set; }

        public DateOnly ValidTo { get; set; }
    }
}
