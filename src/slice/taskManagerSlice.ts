import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    taskManager: JSON.parse(localStorage.getItem("taskManager") || "[]"),
  };

  export const taskManagerSlice = createSlice({
    name: "taskManager",
    initialState,
    reducers: {
      addTask: (state: any, action: any) => {
        state.taskManager.push(action.payload);
        localStorage.setItem("taskManager", JSON.stringify(state.taskManager));
      },
      editTask:(state: any, action: any) =>{
        const index = state.taskManager.findIndex((item: any) => item.id === action.payload.id);
        if(index !== -1){
          state.taskManager[index] = action.payload;
          localStorage.setItem("taskManager", JSON.stringify(state.taskManager)); 
        }
      },
      deleteTask:(state: any, action: any) =>{
        state.taskManager = state.taskManager.filter((item: any) => item.id !== action.payload.id);
        localStorage.setItem("taskManager", JSON.stringify(state.taskManager));
      }
    },
  });

  export const { addTask, editTask } = taskManagerSlice.actions;
  export default taskManagerSlice.reducer;