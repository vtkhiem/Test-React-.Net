using EmployeeQualification.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeQualification.API
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            // 2. Đăng ký DbContext kết nối SQL Server lấy chuỗi từ appsettings.json
            builder.Services.AddDbContext<EmployeeQualificationContext>(options =>
                options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

            // 3. Cấu hình CORS để xíu nữa cho phép app React gọi sang API
            builder.Services.AddCors(options =>
                options.AddPolicy("AllowReactApp", policy =>
                    policy.WithOrigins("http://localhost:5173") // Port mặc định của React Vite
                          .AllowAnyHeader()
                          .AllowAnyMethod()));

            // =============================================================
            // Đăng ký AutoMapper và quét qua Assembly hiện tại để tìm các file kế thừa "Profile"
            builder.Services.AddAutoMapper(typeof(Program).Assembly);

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            app.UseCors("AllowReactApp");
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseHttpsRedirection();

            app.UseAuthorization();

            app.MapControllers();

            app.Run();
        }
    }
}
