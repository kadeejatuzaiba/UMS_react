import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./Components/ProtectedRoute";
import AdminRoute from "./Components/AdminRoute";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import Profile from "./Pages/Profile";
import AdminDashboard from "./Pages/AdminDashboard";
import AdminEditUser from "./Pages/AdminEditUser";

function App() {
  return (
    <BrowserRouter>
      <Routes>
<Route
  path="/login"
  element={<Login />}
/>
  <Route
    path="/"
    element={
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    }
  />
 <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
  <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
           
          }
        />

        <Route
  path="/admin/edit/:userId"
  element={
    <AdminRoute>
      <AdminEditUser />
    </AdminRoute>
  }
/>
</Routes>
    </BrowserRouter>
  );
}

export default App;