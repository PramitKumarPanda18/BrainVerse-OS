import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing/Landing";
import Dashboard from "./pages/Dashboard/Dashboard";
import Notes from "./pages/Notes/Notes";
import AIChat from "./pages/AIChat/AIChat";
import Calendar from "./pages/Calendar/Calendar";
import Tasks from "./pages/Tasks/Tasks";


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
      <Route path="/notes" element={<Notes />} />
      <Route path="/ai-chat" element={<AIChat />} />
      <Route path="/calendar" element={<Calendar/>} />
      <Route path="/tasks" element={<Tasks/>} />
    </Routes>
  );
}


export default App;