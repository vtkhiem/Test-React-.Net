
using AutoMapper;
using EmployeeQualification.API.DTOs.Employees;
using EmployeeQualification.API.DTOs.Qualifications;
using EmployeeQualification.API.Models;

namespace EmployeeQualification.API.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // Chiều 1: Map từ Request DTO sang Entity (Dùng cho hàm POST/PUT)
            CreateMap<CreateEmployeeQualificationRequest, EmployeeQualification.API.Models.EmployeeQualification>();

            // Chiều 2 (Nếu sau này cần): Map từ Entity ngược lại Response DTO
            CreateMap<EmployeeQualification.API.Models.EmployeeQualification, EmployeeQualificationResponse>();
            // CreateMap<EmployeeQualification.API.Models.EmployeeQualification, EmployeeQualificationResponse>();

            CreateMap<Qualification, QualificationResponse>();


            CreateMap<CreateEmployeeRequest, Employee>();

            CreateMap<Employee, EmployeeResponse>();

            // Cấu hình map nâng cao cho chi tiết: tự động convert bảng trung gian sang QualificationResponse
            CreateMap<Employee, EmployeeDetailResponse>()
                .ForMember(dest => dest.Qualifications, opt => opt.MapFrom(src =>
                    src.EmployeeQualifications.Select(eq => new EmployeeQualificationResponse
                    {
                        Id = eq.Id,
                        Name = eq.Qualification != null ? eq.Qualification.Name : string.Empty,
                        Code = eq.Qualification != null ? eq.Qualification.Code : string.Empty,
                        // Nếu DTO của bạn có thêm Institution, City thì map nốt vào đây nhé
                        Institution = eq.Institution,
                        City = eq.City,
                        ValidFrom = eq.ValidFrom,
                        ValidTo = eq.ValidTo
                    })));
        }
    }
}