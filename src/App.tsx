import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Cookies from "js-cookie";
import CurrencyRatesPage from "./components/pages/CurrencyRatesPage";
import SignInPage from "./components/pages/SignInPage";
import CompetitorsPage from "./components/pages/CompetitorsPage";
import Header from "./components/modules/Header";
import SideBar from "./components/modules/SideBar";
import UsersPage from "./components/pages/UsersPage";
import CurrencyPage from "./components/pages/CurrencyPage";

function App() {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Load authToken on first render
  useEffect(() => {
    const token = Cookies.get("authToken");
    setAuthToken(token || null);
    setInitialized(true);
  }, []);

  // Save current path in localStorage if authenticated and not /login
  useEffect(() => {
    if (authToken && location.pathname !== "/login") {
      localStorage.setItem("lastPath", location.pathname);
    }
  }, [location.pathname, authToken]);

  // On first load after authToken is ready, navigate to lastPath
  useEffect(() => {
    if (!initialized || !authToken) return;

    const lastPath = localStorage.getItem("lastPath");
    if (lastPath && lastPath !== location.pathname) {
      navigate(lastPath, { replace: true });
    }
    // else stay on current route (e.g., /rates or /competitors)
  }, [initialized, authToken, navigate, location.pathname]);

  if (!initialized) return null; // prevent flash before token check

  return (
    <>
      {authToken && <Header />}
      <div className="flex p-10">
        <div className="">{authToken && <SideBar />}</div>
        <div className="relative flex-1">
          <Routes>
            <Route
              path="/login"
              element={
                authToken ? (
                  <Navigate to="/" replace />
                ) : (
                  <SignInPage setAuthToken={setAuthToken} />
                )
              }
            />
            <Route
              path="/rates"
              element={
                authToken ? (
                  <CurrencyRatesPage />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/competitors"
              element={
                authToken ? (
                  <CompetitorsPage />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/users"
              element={
                authToken ? (
                  <UsersPage />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/currency"
              element={
                authToken ? (
                  <CurrencyPage />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="*"
              element={
                <Navigate to={authToken ? "/rates" : "/login"} replace />
              }
            />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
