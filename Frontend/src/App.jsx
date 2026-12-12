import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Homepage from "./pages/Homepage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import AdminCreateProblem from "./components/AdminCreateProblem";
import AdminDelete from "./components/AdminDelete";
import AdminUpdate from "./components/AdminUpdate";
import AdminUpdateProblem from "./components/AdminUpdateProblem";
import AdminVideo from "./components/AdminVideo";
import AdminVideoUpload from "./components/AdminVideoUpload";
import AdminLayout from "./components/AdminLayout";
import ProblemPage from "./pages/ProblemPage";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { checkAuth } from "./authSlice";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, initializing, user } = useSelector((state) => state.auth);
  const isAdmin = isAuthenticated && user?.role === 'admin';

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (initializing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Homepage /> : <Navigate to="/signup" />} />
        <Route path="/signup" element={isAuthenticated ? <Navigate to="/" /> : <Signup />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
        {/* One guard + layout for every admin page */}
        <Route path="/admin" element={isAdmin ? <AdminLayout /> : <Navigate to="/" />}>
          <Route index element={<Admin />} />
          <Route path="create" element={<AdminCreateProblem />} />
          <Route path="update" element={<AdminUpdate />} />
          <Route path="update/:problemId" element={<AdminUpdateProblem />} />
          <Route path="delete" element={<AdminDelete />} />
          <Route path="video" element={<AdminVideo />} />
          <Route path="video/upload/:problemId" element={<AdminVideoUpload />} />
        </Route>
        <Route path="/problem/:problemId" element={isAuthenticated ? <ProblemPage /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
