export default function EmployeeQualificationsTable({
  qualifications,
  onAddClick,
}) {
  return (
    <div
      className="panel"
      style={{ marginTop: "20px", borderTop: "1px solid #ddd" }}
    >
      <div className="panel-header">
        <span>Qualifications</span>
        <button type="button" onClick={onAddClick} className="btn-add">
          ADD
        </button>
      </div>

      <table className="custom-table">
        <thead>
          <tr>
            <th style={{ width: "50px" }}>#</th>
            <th>Name</th>
            <th>Institution</th>
            <th>City</th>
            <th>Valid From</th>
            <th>Valid To</th>
            <th style={{ textAlign: "center" }}>Is Valid?</th>
          </tr>
        </thead>
        <tbody>
          {qualifications.map((q, index) => {
            const today = new Date();
            const validToDate = q.validTo ? new Date(q.validTo) : null;
            const isValid = !validToDate || validToDate >= today;

            return (
              <tr key={q.id}>
                <td>{index + 1}</td>
                <td className="bold-text">{q.name}</td>
                <td>{q.institution}</td>
                <td>{q.city}</td>
                <td>
                  {q.validFrom
                    ? new Date(q.validFrom).toLocaleDateString("vi-VN")
                    : ""}
                </td>
                <td>
                  {q.validTo
                    ? new Date(q.validTo).toLocaleDateString("vi-VN")
                    : "N/A"}
                </td>
                <td style={{ textAlign: "center", fontSize: "16px" }}>
                  {isValid ? (
                    <span className="text-valid">✔</span>
                  ) : (
                    <span className="text-invalid">✘</span>
                  )}
                </td>
              </tr>
            );
          })}
          {qualifications.length === 0 && (
            <tr>
              <td colSpan="7" className="empty-row">
                Nhân viên này chưa được cấp bằng nào. Bấm nút ADD để thêm!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
