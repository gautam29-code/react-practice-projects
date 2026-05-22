import { Routes, Route, BrowserRouter } from "react-router-dom";
import { useState } from "react";
import Login from "./component/Login";
import Dashboard from "./component/Dashboard";
import ProtectedRoute from "./component/ProtectedRoute";
import { Navigate } from "react-router-dom";
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login  etIsLoggedIn={setIsLoggedIn}/>} />


        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isAuth={isLoggedIn}>
              <Dashboard />
            </ProtectedRoute>


          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
