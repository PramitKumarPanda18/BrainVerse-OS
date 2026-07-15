import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing/Landing";
import Dashboard from "./pages/Dashboard/Dashboard";

import Login from "./auth/Login/Login";
import Signup from "./auth/Signup/Signup";
import ForgotPassword from "./auth/ForgotPassword/ForgotPassword";



function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}


export default App;