import './Finance.css'
import FinanceForm from './components/FinanceForm';
import Statistic from './components/Statistic';
import { useEffect } from 'react';
import { useAppDispatch } from "./state/hooks";
import { loadUserFromStorage } from "./state/authentification/authentificationSlice";
import { Routes, Route } from "react-router-dom";
import Login from './components/Auth/Login';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import { logoutAuth } from './state/authentification/authentificationSlice';
import { useNavigate } from "react-router-dom";

const FinanceApp = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutAuth());
    navigate("/login");
  };
  
  useEffect(() => {
    dispatch(loadUserFromStorage());
  }, []);

    return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
        <ProtectedRoute allowedRoles={["guest", "owner", "admin"]}>
          <div className="financeBox">
            <div className='title'>
              <nav>
                </nav>
                <h2>Finance Tracker</h2>
                <button onClick={handleLogout}>Logout</button>
            </div>
                <Statistic/>
                <FinanceForm/>
          </div>
        </ProtectedRoute>
        }
      />
    </Routes>
    );
};

export default FinanceApp