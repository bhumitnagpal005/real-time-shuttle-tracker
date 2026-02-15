import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Driver from "./pages/Driver";
import Student from "./pages/Student";

function App() {
  return (
    <Router>
      <div>

        {/* NAVBAR */}
        <div className="navbar">
          <div className="logo">
            <span className="logo-icon">🚍</span>
            <span className="logo-text">Smart Shuttle</span>
          </div>

          <div className="nav-links">
            <NavLink
              to="/driver"
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              Driver
            </NavLink>

            <NavLink
              to="/student"
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              Student
            </NavLink>
          </div>

          <div className="profile">
            <div className="avatar">B</div>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="dashboard">
          <Routes>
            <Route path="/driver" element={<Driver />} />
            <Route path="/student" element={<Student />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;
