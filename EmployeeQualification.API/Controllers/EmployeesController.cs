using AutoMapper;
using AutoMapper.QueryableExtensions;
using EmployeeQualification.API.DTOs.Employees;
using EmployeeQualification.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeQualification.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeesController : ControllerBase
    {
        private readonly EmployeeQualificationContext _context;
        private readonly IMapper _mapper;

        public EmployeesController(EmployeeQualificationContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        // 1. API: LẤY DANH SÁCH NHÂN VIÊN (Đã nâng cấp ActionResult + Tối ưu tìm kiếm)
        [HttpGet]
        public async Task<ActionResult<object>> GetEmployees(
            [FromQuery] string? search = "",
            [FromQuery] int page = 1,
            [FromQuery] string? sortBy = "FirstName",
            [FromQuery] bool isAsc = true)
        {
            int pageSize = 5;

            // Tối ưu hiệu năng: Thêm AsNoTracking() vì hàm này chỉ đọc dữ liệu hiển thị
            var query = _context.Employees.AsNoTracking().AsQueryable();

            // Sửa gợi ý CA1862: Dùng StringComparison để tăng tốc độ xử lý chuỗi của bộ nhớ
            if (!string.IsNullOrEmpty(search))
            {
                string keyword = search.Trim();
                query = query.Where(e =>
                    (e.FirstName != null && e.FirstName.Contains(keyword, StringComparison.OrdinalIgnoreCase)) ||
                    (e.LastName != null && e.LastName.Contains(keyword, StringComparison.OrdinalIgnoreCase)) ||
                    (e.MiddleName != null && e.MiddleName.Contains(keyword, StringComparison.OrdinalIgnoreCase))
                );
            }

            if (string.Equals(sortBy, "lastname", StringComparison.OrdinalIgnoreCase))
            {
                query = isAsc ? query.OrderBy(e => e.LastName) : query.OrderByDescending(e => e.LastName);
            }
            else
            {
                query = isAsc ? query.OrderBy(e => e.FirstName) : query.OrderByDescending(e => e.FirstName);
            }

            var totalRecords = await query.CountAsync();

            // Dùng ProjectTo để EF Core tự sinh câu lệnh SQL SELECT đúng các cột trong EmployeeResponse
            var employees = await query
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ProjectTo<EmployeeResponse>(_mapper.ConfigurationProvider)
                .ToListAsync();

            return Ok(new
            {
                TotalRecords = totalRecords,
                Page = page,
                PageSize = pageSize,
                Data = employees
            });
        }

        // 2. GET: api/employees/{id} (Nâng cấp ActionResult để Swagger hiện Schema mẫu)
        [HttpGet("{id}")]
        public async Task<ActionResult<EmployeeDetailResponse>> GetEmployeeById(int id)
        {
            var employee = await _context.Employees
                .AsNoTracking() // Tối ưu hiệu năng
                .Include(e => e.EmployeeQualifications)
                .ThenInclude(eq => eq.Qualification)
                .FirstOrDefaultAsync(e => e.Id == id);

            if (employee == null)
            {
                return NotFound(new { Message = "Không tìm thấy nhân viên này!" });
            }

            // Map ra DTO chi tiết sạch sẽ, không còn các trường thừa thãi hay = null nữa
            var resultDto = _mapper.Map<EmployeeDetailResponse>(employee);
            return resultDto; // Return trực tiếp DTO không cần bọc Ok()
        }

        // 3. POST: api/employees (Chuẩn RESTful 201 Created)
        [HttpPost]
        public async Task<IActionResult> CreateEmployee([FromBody] CreateEmployeeRequest request)
        {
            var employeeEntity = _mapper.Map<Employee>(request);

            _context.Employees.Add(employeeEntity);
            await _context.SaveChangesAsync();

            // Trả về DTO sạch cho Body của Response
            var responseDto = _mapper.Map<EmployeeResponse>(employeeEntity);

            return CreatedAtAction(nameof(GetEmployeeById), new { id = employeeEntity.Id }, responseDto);
        }

        // 4. PUT: api/employees/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEmployee(int id, [FromBody] CreateEmployeeRequest request)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
            {
                return NotFound(new { Message = "Không tìm thấy nhân viên để cập nhật!" });
            }

            _mapper.Map(request, employee);
            await _context.SaveChangesAsync();

            return Ok(new { Message = "Cập nhật nhân viên thành công!" });
        }

        // 5. DELETE: api/employees/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            var employee = await _context.Employees
                .Include(e => e.EmployeeQualifications)
                .FirstOrDefaultAsync(e => e.Id == id);

            if (employee == null)
            {
                return NotFound(new { Message = "Không tìm thấy nhân viên để xóa!" });
            }

            // Sửa gợi ý CA1860: Đổi từ .Any() sang .Count > 0 để check danh sách đã nạp nhanh hơn
            if (employee.EmployeeQualifications.Count > 0)
            {
                _context.EmployeeQualifications.RemoveRange(employee.EmployeeQualifications);
            }

            _context.Employees.Remove(employee);
            await _context.SaveChangesAsync();

            return Ok(new { Message = "Đã xóa nhân viên thành công!" });
        }
    }
}