import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Company from "./pages/Company";
import AllApplicants from "./pages/AllApplicants";

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside className="w-60 bg-white border-r p-5 flex flex-col justify-between">
          <div>
            <h1 className="text-lg font-semibold text-indigo-700 mb-8">Jobify</h1>
            <nav className="space-y-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md ${
                    isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                Company
              </NavLink>
              <NavLink
                to="/applicants"
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md ${
                    isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                All Applicants
              </NavLink>
            </nav>
          </div>

          <div className="text-sm text-gray-400 text-center">© 2025 Jobify</div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Company />} />
            <Route path="/applicants" element={<AllApplicants />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
