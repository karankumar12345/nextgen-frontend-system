import { BrowserRouter, Routes as ReactRoutes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import AppLayout from "./layout/AppLayout";
import Verfication from "./pages/verification";
import SignUp from "./pages/signup";
import LoginPage from "./pages/login";
import type { RootState } from "./store";

const authenticatedRoutes = (
  <>
    <Route element={<AppLayout />}>
      <Route path="/" element={<div>Home</div>} />
      <Route path="/settings" element={<div>Settings</div>} />
    </Route>
    <Route path="/login" element={<Navigate to="/" replace />} />
    <Route path="/signup" element={<Navigate to="/" replace />} />
    <Route path="/verification" element={<Navigate to="/" replace />} />
    <Route path="/auth" element={<Navigate to="/" replace />} />
  </>
);

const nonAuthenticatedRoutes = (
  <>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignUp />} />
    <Route path="/verification" element={<Verfication />} />
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/settings" element={<Navigate to="/login" replace />} />
    <Route path="/auth" element={<Navigate to="/login" replace />} />
  </>
);
const Routes = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  return (
    <BrowserRouter>
      <ReactRoutes>
        {isAuthenticated ? authenticatedRoutes : nonAuthenticatedRoutes}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />}
        />
      </ReactRoutes>
    </BrowserRouter>
  );
};

export default Routes;
