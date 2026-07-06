import { BrowserRouter, Routes as ReactRoutes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import AppLayout from "./layout/AppLayout";
import Verfication from "./pages/verification";
import SignUp from "./pages/signup";
import LoginPage from "./pages/login";
import type { RootState } from "./store";
import SettingPage from "./pages/settings";
import Users from "./pages/users";
import Dashboard from "./pages/dashboard";
import MeetingPage from "./pages/meeting";

const authenticatedRoutes = (
  <>
    <Route path="/room/:id" element={<MeetingPage />} />
    <Route element={<AppLayout />}>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/settings" element={<SettingPage />} />
      <Route path="/users" element={<Users />} />
    </Route>
    <Route path="/login" element={<Navigate to="/dashboard" replace />} />
    <Route path="/signup" element={<Navigate to="/dashboard" replace />} />
    <Route path="/verification" element={<Navigate to="/dashboard" replace />} />
    <Route path="/auth" element={<Navigate to="/dashboard" replace />} />
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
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
        {!isAuthenticated && (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </ReactRoutes>
    </BrowserRouter>
  );
};

export default Routes;
