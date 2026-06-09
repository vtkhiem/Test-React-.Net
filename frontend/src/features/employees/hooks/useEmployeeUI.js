import { useReducer } from "react";

const initialState = {
  tempSearch: "", // Lưu tạm từ khóa gõ ở ô input, bấm nút Search mới đẩy lên Server State
  isModalOpen: false, // Trạng thái đóng mở modal bằng cấp
  selectedEmployeeId: null, // ID nhân viên đang được chọn để gán bằng cấp
};

const ACTION_TYPES = {
  SET_TEMP_SEARCH: "SET_TEMP_SEARCH",
  OPEN_QUALIFICATION_MODAL: "OPEN_QUALIFICATION_MODAL",
  CLOSE_QUALIFICATION_MODAL: "CLOSE_QUALIFICATION_MODAL",
};

function uiReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.SET_TEMP_SEARCH:
      return { ...state, tempSearch: action.payload };
    case ACTION_TYPES.OPEN_QUALIFICATION_MODAL:
      return {
        ...state,
        isModalOpen: true,
        selectedEmployeeId: action.payload,
      };
    case ACTION_TYPES.CLOSE_QUALIFICATION_MODAL:
      return { ...state, isModalOpen: false, selectedEmployeeId: null };
    default:
      return state;
  }
}

export const useEmployeeUI = () => {
  const [state, dispatch] = useReducer(uiReducer, initialState);
  return { state, dispatch, ACTION_TYPES };
};
