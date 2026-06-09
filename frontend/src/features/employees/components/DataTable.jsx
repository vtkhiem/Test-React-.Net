import { useNavigate } from "react-router-dom";

export default function DataTable({ data, filters, setFilters, pageSize, onDelete }) {
  const navigate = useNavigate(); // Hook này có thể khai báo trực tiếp ở con cho đỡ phải truyền từ cha xuống

  return (
    <div className="panel">
      <div className="panel-header">
        <span>Employees</span>
        <button onClick={() => navigate("/employee/add")} className="btn-add">
          ADD
        </button>
      </div>

      <table className="custom-table">
        <thead>
          <tr>
            <th style={{ width: "50px" }}>#</th>
            <th
              onClick={() =>
                setFilters((p) => ({
                  ...p,
                  sortBy: "FirstName",
                  isAsc: !p.isAsc,
                }))
              }
              className="sortable-th"
            >
              First Name{" "}
              {filters.sortBy === "FirstName" ? (filters.isAsc ? " ↓" : " ↑") : ""}
            </th>
            <th>Last Name</th>
            <th>Gender</th>
            <th>Birth Date</th>
            <th>Email Address</th>
            <th style={{ textAlign: "center" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.data?.map((emp, index) => (
            <tr key={emp.id}>
              {/* Tính toán số thứ tự tịnh tiến theo trang */}
              <td>{(filters.page - 1) * pageSize + index + 1}</td>
              <td
                onClick={() => navigate(`/employee/edit/${emp.id}`)}
                className="emp-name-link"
              >
                {emp.firstName}
              </td>
              <td>{emp.lastName}</td>
              <td>{emp.gender}</td>
              <td>
                {emp.birthDate
                  ? new Date(emp.birthDate).toLocaleDateString("vi-VN")
                  : ""}
              </td>
              <td>{emp.email}</td>
              <td style={{ textAlign: "center" }}>
                <button onClick={() => onDelete(emp.id)} className="btn-delete">
                  × DELETE
                </button>
              </td>
            </tr>
          ))}
          {/* Phòng hờ trường hợp không tìm thấy kết quả nào */}
          {data?.data?.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", color: "#999", padding: "20px" }}>
                Không tìm thấy nhân viên nào khớp với bộ lọc.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}