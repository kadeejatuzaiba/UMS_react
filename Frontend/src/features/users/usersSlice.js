import { createSlice } from "@reduxjs/toolkit";
import {
  fetchUsers,
  searchUsers,
  deleteUserByAdmin,
  fetchUserById,
  updateUserByAdmin
} from "./usersThunk";

const initialState = {
  list: [],
  selectedUser: null,
  loading: false,
  error: null
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    // 🔹 FETCH USERS
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true;
    });

    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.list = action.payload;
    });

    builder.addCase(fetchUsers.rejected, (state) => {
      state.loading = false;
    });

    // 🔹 SEARCH USERS
    builder.addCase(searchUsers.fulfilled, (state, action) => {
      state.list = action.payload;
    });

    // 🔹 DELETE USER
    builder.addCase(deleteUserByAdmin.fulfilled, (state, action) => {
      state.list = state.list.filter(u => u._id !== action.payload);
    });

    // 🔹 GET SINGLE USER
    builder.addCase(fetchUserById.fulfilled, (state, action) => {
      state.selectedUser = action.payload;
    });

    // 🔹 UPDATE USER
    builder.addCase(updateUserByAdmin.fulfilled, (state, action) => {
      state.selectedUser = action.payload;
    });
  }
});

export default usersSlice.reducer;