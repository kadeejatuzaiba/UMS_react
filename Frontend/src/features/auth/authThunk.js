import axios from "axios";
import { setUser, setLoading, logout } from "./authSlice";

export const checkAuth = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    const token = localStorage.getItem("token");

    if (!token) {
      dispatch(logout());
      return;
    }

    const res = await axios.get("http://localhost:3000/api/user/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    dispatch(setUser(res.data));
  } catch (error) {
    dispatch(logout());
  } finally {
    dispatch(setLoading(false));
  }
};