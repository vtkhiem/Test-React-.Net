import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import EmployeeList from "./features/employees/EmployeeList";
import EmployeeForm from "./features/employees/EmployeeForm";
import "./index.css"; // Nạp reset toàn cục và input
import "./App.css";   // Nạp đống class component sạch chúng ta vừa viết

// Khởi tạo một đối tượng QueryClient quản lý cache của toàn bộ hệ thống
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Không tự động gọi lại API khi người dùng tab ra tab vào trình duyệt
      retry: 1, // Nếu API lỗi, chỉ thử lại duy nhất 1 lần
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div
          style={{ padding: "20px", fontFamily: "Segoe UI, Arial, sans-serif" }}
        >
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/employee/add" element={<EmployeeForm />} />
            <Route path="/employee/edit/:id" element={<EmployeeForm />} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
