import { useState } from "react";
import { useEmployeeQuery } from "./hooks/useEmployeeQuery";
import { useEmployeeUI } from "./hooks/useEmployeeUI";
import QualificationModal from "./components/QualificationModal";
import Pagination from "./components/Pagination"; // <-- Tách bộ phân trang ra ngoài
import SearchBar from "./components/SearchBar";
import DataTable from "./components/DataTable";
export default function EmployeeList() {
  const [filters, setFilters] = useState({
    search: "",
    page: 1,
    sortBy: "FirstName",
    isAsc: true,
  });

  const { employeesQuery, deleteMutation } = useEmployeeQuery(filters);
  const { data, isLoading, isError, isPlaceholderData } = employeesQuery;
  const { state, dispatch, ACTION_TYPES } = useEmployeeUI();

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa nhân viên này?")) {
      await deleteMutation.mutateAsync(id);
    }
  };

  const totalRecords = data?.totalRecords || 0;
  const pageSize = data?.pageSize || 5;
  const totalPages = Math.ceil(totalRecords / pageSize) || 1;

  if (isLoading && !data)
    return <div className="loading">Loading data from .NET Server...</div>;
  if (isError) return <div className="error">API Connection Error!</div>;

  return (
    <div
      className="dashboard-container"
      style={{ opacity: isPlaceholderData ? 0.7 : 1 }}
    >
      {/* 1. SEARCH BAR */}
      <SearchBar
        onSearch={(text) =>
          setFilters((prev) => ({ ...prev, search: text, page: 1 }))
        }
      />

      {/* 2. DATA TABLE */}
      <DataTable
        data={data}
        filters={filters}
        setFilters={setFilters}
        pageSize={pageSize}
        onDelete={handleDelete}
      />
      {/* 3. PAGINATION (Gọn gàng trong 1 dòng) */}
      <Pagination
        currentPage={filters.page}
        totalPages={totalPages}
        isPlaceholderData={isPlaceholderData}
        onPageChange={(newPage) =>
          setFilters((prev) => ({ ...prev, page: newPage }))
        }
      />

      {state.isModalOpen && (
        <QualificationModal
          employeeId={state.selectedEmployeeId}
          onClose={() =>
            dispatch({ type: ACTION_TYPES.CLOSE_QUALIFICATION_MODAL })
          }
        />
      )}
    </div>
  );
}
