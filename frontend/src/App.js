import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./component/common/Dashboard.jsx";
import Login from "./component/user/Login.jsx";
import Signup from "./component/user/Signup.jsx";
import UserDashboard from "./component/user/Userdashboard.jsx";
import AssessStudent from "./component/user/AssesStudent.jsx";
import Insights from "./component/user/Insights.jsx";
import Profile from "./component/user/Profile.jsx";
// optional if you add later

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/userdashboard" element={<UserDashboard />} />
<Route path="/predict" element={<AssessStudent />} />
<Route path="/analytics" element={<Insights />} />
<Route path="/profile" element={<Profile />} />



      </Routes>
    </Router>
  );
}

export default App;
