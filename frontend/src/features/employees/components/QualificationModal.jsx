
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { employeeApi } from "../services/employeeApi";

export default function QualificationModal({ employeeId, onClose }) {
  const queryClient = useQueryClient();

  // 1. Load danh mục tất cả loại bằng cấp để đổ vào Dropdown Select
  const { data: qualList } = useQuery({
    queryKey: ["qualificationsList"],
    queryFn: employeeApi.getQualificationsList,
  });

  // 2. React Hook Form xử lý dữ liệu nhập vào Modal
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      qualificationId: "",
      institution: "",
      city: "",
      validFrom: "",
      validTo: "", // Cố định trường dữ liệu thời hạn kết thúc
    },
  });

  // 3. Mutation để lưu vào bảng trung gian .NET
  const addQualMutation = useMutation({
    mutationFn: employeeApi.addQualification,
    onSuccess: () => {
      // Làm tươi lại cục chi tiết nhân viên để cập nhật danh sách bằng mới hiển thị ở bảng dưới
      queryClient.invalidateQueries({ queryKey: ["employee", employeeId] });
      alert("Cấp bằng thành công!");
      onClose();
    },
  });

  const onSubmit = async (data) => {
    // Đóng gói payload khớp hoàn toàn với cấu trúc Entity Model của .NET Backend
    const payload = {
      // 1. Các trường dữ liệu cơ bản và Khóa ngoại (Foreign Key) để DB map liên kết
      qualificationId: parseInt(data.qualificationId),
      employeeId: parseInt(employeeId),
      institution: data.institution,

      // 2. Trường Note xử lý cho phép null/trống
      note: data.note || null,

      // 3. Các trường bổ sung 
      city: data.city || "",
      validFrom: data.validFrom ? data.validFrom : null,
      validTo: data.validTo ? data.validTo : null,
      
      // 4. Đặt bằng null để EF Core KHÔNG cố tình INSERT bản ghi mới vào bảng Employee và Qualification
      employee: null,
      qualification: null,
    };

    // Bắn thẳng sang API
    await addQualMutation.mutateAsync(payload);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999, // Đảm bảo modal luôn nổi lên trên cùng màn hình
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "5px",
          width: "400px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        <h3 style={{ marginBottom: "15px", color: "#179ba2" }}>
          Assign New Qualification
        </h3>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Chọn loại bằng cấp */}
          <div style={{ marginBottom: "10px" }}>
            <label>Select Qualification (*):</label>
            <select
              {...register("qualificationId", {
                required: "Vui lòng chọn loại bằng",
              })}
              style={{ width: "100%" }}
            >
              <option value="">-- Choose --</option>
              {qualList?.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.name}
                </option>
              ))}
            </select>
            {errors.qualificationId && (
              <span style={{ color: "red", fontSize: "12px" }}>
                {errors.qualificationId.message}
              </span>
            )}
          </div>

          {/* Nhập tên trường */}
          <div style={{ marginBottom: "10px" }}>
            <label>Institution (*):</label>
            <input
              type="text"
              {...register("institution", {
                required: "Tên trường không được để trống",
              })}
              style={{ width: "100%" }}
            />
            {errors.institution && (
              <span style={{ color: "red", fontSize: "12px" }}>
                {errors.institution.message}
              </span>
            )}
          </div>

          {/* Nhập thành phố */}
          <div style={{ marginBottom: "10px" }}>
            <label>City:</label>
            <input
              type="text"
              {...register("city")}
              style={{ width: "100%" }}
            />
          </div>

          {/* Ngày có hiệu lực */}
          <div style={{ marginBottom: "10px" }}>
            <label>Valid From:</label>
            <input
              type="date"
              {...register("validFrom")}
              style={{ width: "100%" }}
            />
          </div>

          {/* BỔ SUNG: Ngày hết hiệu lực (Valid To) */}
          <div style={{ marginBottom: "10px" }}>
            <label>Valid To:</label>
            <input
              type="date"
              {...register("validTo")}
              style={{ width: "100%" }}
            />
          </div>

          {/* Khu vực nút bấm điều hướng */}
          <div
            style={{
              marginTop: "20px",
              display: "flex",
              justifyContent: "end",
              gap: "10px",
            }}
          >
            <button
              type="button"
              onClick={onClose}
              style={{
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                color: "#333",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={addQualMutation.isPending}
              style={{ backgroundColor: "#00bcd4", color: "white" }}
            >
              {addQualMutation.isPending ? "Saving..." : "Accept"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
