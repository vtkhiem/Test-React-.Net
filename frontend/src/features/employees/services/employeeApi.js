import axiosClient from "../../../api/axiosClient";

export const employeeApi = {
  getAll: async ({ search, page, sortBy, isAsc }) => {
    const response = await axiosClient.get("/employees", {
      params: { search, page, sortBy, isAsc },
    });
    return response.data; // Trả về { totalRecords, page, pageSize, data }
  },
  getById: async (id) => {
    const response = await axiosClient.get(`/employees/${id}`);
    return response.data;
  },
  create: async (data) => {
    return (await axiosClient.post("/employees", data)).data;
  },
  update: async ({ id, data }) => {
    return (await axiosClient.put(`/employees/${id}`, data)).data;
  },
  delete: async (id) => {
    return (await axiosClient.delete(`/employees/${id}`)).data;
  },
  getQualificationsList: async () => {
    return (await axiosClient.get("/qualifications")).data;
  },
  addQualification: async (data) => {
    return (
      await axiosClient.post("/qualifications/employee-qualification", data)
    ).data;
  },
};
