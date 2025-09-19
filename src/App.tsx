import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import CurrencyRatesPage from "./components/pages/CurrencyRatesPage";
import SignInPage from "./components/pages/SignInPage";

function App() {
  const [authToken, setAuthToken] = useState<string | null>(null);

  useEffect(() => {
    const token = Cookies.get("authToken");
    if (token) setAuthToken(token);
  }, []);

  return (
    <Router>
      <Routes>

        {/* Public route */}
        <Route
          path="/login"
          element={authToken ? <Navigate to="/" replace /> : <SignInPage setAuthToken={setAuthToken} />}
        />

        {/* Private route */}
        <Route
          path="/"
          element={authToken ? <CurrencyRatesPage /> : <Navigate to="/login" replace />}
        />

      </Routes>
    </Router>
  );
}

export default App;
