import { createSlice } from "@reduxjs/toolkit";

const fileSlice = createSlice({
    name: "files",
    initialState: {
        files: JSON.parse(localStorage.getItem("files")) || [],
    },
    reducers: {
        addFile: (state, action) => {
            state.files.push(action.payload);
        },
        deleteFile: (state, action) => {
            state.files = state.files.filter(f => f.id !== action.payload);
        },
        updateFile: (state, action) => {
            const { id, updates } = action.payload;
            const file = state.files.find(f => f.id === id);
            if (file) Object.assign(file, updates);
        },
    },
});

export const { addFile, deleteFile, updateFile } = fileSlice.actions;
export default fileSlice.reducer;