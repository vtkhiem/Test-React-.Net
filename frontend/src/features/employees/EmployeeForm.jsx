import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useEmployeeDetailQuery } from "./hooks/useEmployeeQuery";
import QualificationModal from "./components/QualificationModal";
import EmployeeQualificationsTable from "./components/EmployeeQualificationsTable"; // <-- Tách ra đây

export default function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { detailQuery, upsertMutation } = useEmployeeDetailQuery(id);
  const { data: initialData, isLoading } = detailQuery;

  const { register, handleSubmit, reset } = useForm({
    defaultValues: { firstName: "", middleName: "", lastName: "", gender: "Male", birthDate: "", note: "" },
  });

  useEffect(() => {
    if (initialData) {
      const formattedDate = initialData.birthDate ? initialData.birthDate.split("T")[0] : "";
      reset({ ...initialData, birthDate: formattedDate });
    }
  }, [initialData, reset]);

  const onSubmitForm = async (formData) => {
    try {
      await upsertMutation.mutateAsync(formData);
      navigate("/");
    } catch (err) {
      alert("Error saving data: " + err.message);
    }
  };

  if (id && isLoading) return <div className="loading">Loading employee details...</div>;

  return (
    <div className="form-card">
      <div className="form-header">
        {id ? `EDIT ${initialData?.firstName || ""} ${initialData?.lastName || ""}` : "NEW EMPLOYEE"}
      </div>

      <form onSubmit={handleSubmit(onSubmitForm)} className="main-form">
        <div className="form-group">
          <label>First Name</label>
          <input type="text" {...register("firstName", { required: true })} />
        </div>

        <div className="form-group">
          <label>Middle Name</label>
          <input type="text" {...register("middleName")} />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input type="text" {...register("lastName", { required: true })} />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select {...register("gender")}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label>Birth Date</label>
          <input type="date" {...register("birthDate", { required: true })} />
        </div>

        <div className="form-group">
          <label>Note</label>
          <textarea {...register("note")} rows="4"></textarea>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate("/")} className="btn-cancel">Cancel</button>
          <button type="submit" disabled={upsertMutation.isPending} className="btn-submit">
            {upsertMutation.isPending ? "Saving..." : "Accept"}
          </button>
        </div>
      </form>

      {/* Sạch chữ hẳn! Bảng bằng cấp giờ chỉ tốn đúng 1 dòng lệnh */}
      {id && initialData?.qualifications && (
        <EmployeeQualificationsTable 
          qualifications={initialData.qualifications} 
          onAddClick={() => setIsModalOpen(true)} 
        />
      )}

      {isModalOpen && <QualificationModal employeeId={id} onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}