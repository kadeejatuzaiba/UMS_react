import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:3000/api/admin";

// 🔐 helper to get token
const getToken = () => localStorage.getItem("token");


// =======================
// 1. GET ALL USERS
// =======================
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API}/users`, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch users"
      );
    }
  }
);


// =======================
// 2. SEARCH USERS
// =======================
export const searchUsers = createAsyncThunk(
  "users/searchUsers",
  async (query, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `${API}/users?search=${query}`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`
          }
        }
      );

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Search failed"
      );
    }
  }
);


// =======================
// 3. DELETE USER
// =======================
export const deleteUserByAdmin = createAsyncThunk(
  "users/deleteUserByAdmin",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API}/user/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });

      return id; // return deleted user id
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Delete failed"
      );
    }
  }
);


// =======================
// 4. GET SINGLE USER
// =======================
export const fetchUserById = createAsyncThunk(
  "users/fetchUserById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API}/users`, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });

      const user = res.data.find((u) => u._id === id);

      return user;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch user"
      );
    }
  }
);


// =======================
// 5. UPDATE USER
// =======================
export const updateUserByAdmin = createAsyncThunk(
  "users/updateUserByAdmin",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await axios.put(
        `${API}/user/${id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`
          }
        }
      );

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Update failed"
      );
    }
  }
);