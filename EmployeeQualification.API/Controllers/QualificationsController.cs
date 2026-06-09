using AutoMapper;
using AutoMapper.QueryableExtensions;
using EmployeeQualification.API.DTOs.Qualifications;
using EmployeeQualification.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeQualification.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class QualificationsController : ControllerBase
    {
        private readonly EmployeeQualificationContext _context;
        private readonly IMapper _mapper;
        public QualificationsController(EmployeeQualificationContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        // API 1: Sửa thành Task<ActionResult<IEnumerable<object>>>
        // Lợi ích: Swagger tự động biết API này trả về một danh sách (Array Object)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<QualificationResponse>>> GetAllQualifications()
        {
            // Dùng ProjectTo giúp EF Core tự Select đúng các trường của DTO, tối ưu câu lệnh SQL
            var list = await _context.Qualifications
                .ProjectTo<QualificationResponse>(_mapper.ConfigurationProvider)
                .ToListAsync();

            return list; // KHÔNG CẦN bọc Ok(list) nữa, return trực tiếp object luôn!
        }

        // API 2: Thêm mới bằng cấp cho một nhân viên cụ thể (Lưu vào bảng trung gian)
        [HttpPost("employee-qualification")]
        public async Task<IActionResult> AddEmployeeQualification([FromBody] CreateEmployeeQualificationRequest request)
        {
            var employeeQualificationEntity = _mapper.Map<EmployeeQualification.API.Models.EmployeeQualification>(request);

            _context.EmployeeQualifications.Add(employeeQualificationEntity);
            await _context.SaveChangesAsync();

            // Map ngược entity vừa tạo sang Response DTO để trả về dữ liệu sạch cho Frontend
            var resultDto = _mapper.Map<EmployeeQualificationResponse>(employeeQualificationEntity);

            return CreatedAtAction(
                "GetEmployeeById",
                "Employees",
                new { id = employeeQualificationEntity.EmployeeId },
                new { Message = "Thêm bằng cấp thành công!", Data = resultDto } // Truyền resultDto vào đây
            );
        }
    }
}