import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { employeeApi } from "../services/employeeApi";

export const useEmployeeQuery = (filters) => {
  const queryClient = useQueryClient();

  // 1. Fetch danh sách nhân viên kèm Caching
  const employeesQuery = useQuery({
    queryKey: ["employees", filters], // Khóa cache phụ thuộc vào filters (Search, Page, Sort)
    queryFn: () => employeeApi.getAll(filters),
    staleTime: 1000 * 60 * 5, // Dữ liệu được coi là "fresh" trong 5 phút, không fetch lại bậy bạ
    gcTime: 1000 * 60 * 10, // Giữ lại dữ liệu trong bộ nhớ đệm 10 phút trước khi xóa (Garbage Collection)
  });

  // 2. Mutation: Xóa nhân viên
  const deleteMutation = useMutation({
    mutationFn: employeeApi.delete,
    onSuccess: () => {
      // Đánh dấu cache cũ và ép hệ thống reload lại danh sách ngầm
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });

  return { employeesQuery, deleteMutation };
};

// 3. Custom Hook cho trang Chi tiết & Chỉnh sửa
export const useEmployeeDetailQuery = (id) => {
  const queryClient = useQueryClient();

  const detailQuery = useQuery({
    queryKey: ["employee", id],
    queryFn: () => employeeApi.getById(id),
    enabled: !!id, // Chỉ kích hoạt khi có ID (Chế độ Edit)
  });

  const upsertMutation = useMutation({
    mutationFn: id
      ? (data) => employeeApi.update({ id, data })
      : employeeApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      if (id) queryClient.invalidateQueries({ queryKey: ["employee", id] });
    },
  });

  return { detailQuery, upsertMutation };
};
