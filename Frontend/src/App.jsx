import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { checkAuth } from "./authSlice";
import Homepage from "./pages/Homepage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import FullScreenLoader from "./components/FullScreenLoader";

// Heavier screens (Monaco editor, admin tools) are split out so the first load stays small.
const ProblemPage = lazy(() => import("./pages/ProblemPage"));
const AdminLayout = lazy(() => import("./components/AdminLayout"));
const Admin = lazy(() => import("./pages/Admin"));
const AdminCreateProblem = lazy(() => import("./components/AdminCreateProblem"));
const AdminUpdate = lazy(() => import("./components/AdminUpdate"));
const AdminUpdateProblem = lazy(() => import("./components/AdminUpdateProblem"));
const AdminDelete = lazy(() => import("./components/AdminDelete"));
const AdminVideo = lazy(() => import("./components/AdminVideo"));
const AdminVideoUpload = lazy(() => import("./components/AdminVideoUpload"));

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, initializing, user } = useSelector((state) => state.auth);
  const isAdmin = isAuthenticated && user?.role === 'admin';

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (initializing) return <FullScreenLoader />;

  return (
    <BrowserRouter>
      <Suspense fallback={<FullScreenLoader />}>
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
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
