import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Main from "./Components/Main";
import Neurosurgery from "./Components/Neurosurgery";
import CriticalCare from "./Components/CriticalCare";
import Diagnostics from "./Components/Diagnostics";
import Orthopedics from "./Components/Orthopedics";
import EmergencyCare from "./Components/EmergenyCare";
import Doctors from "./Components/Doctors";
import Neurology from "./Components/Neurology";
import Q1 from "./Questions/Q1";
import Q2 from "./Questions/Q2";
import Q3 from "./Questions/Q3";
import Profile from "./Components/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= HOME ================= */}
        <Route path="/" element={<Main />} />


        {/* ================= MAIN PAGES ================= */}

        <Route
          path="/neurosurgery"
          element={<Neurosurgery />}
        />
        <Route
          path="/neurology"
          element={<Neurology />}
        />

        <Route
          path="/critical-care"
          element={<CriticalCare />}
        />

        <Route
          path="/diagnostics"
          element={<Diagnostics />}
        />

        <Route
          path="/orthopedics"
          element={<Orthopedics />}
        />

        <Route
          path="/emergency-care"
          element={<EmergencyCare />}
        />

        <Route
          path="/doctors"
          element={<Doctors />}
        />
        <Route
          path="/profile"
          element={<Profile />}
        />


        {/* ================= OPTIONAL SECTION ROUTES ================= */}

        <Route
          path="/services"
          element={<Main />}
        />

        <Route
          path="/appointment"
          element={<Main />}
        />
        <Route
          path="/q1"
          element={<Q1/>}
        />
        <Route
          path="/q2"
          element={<Q2/>}
        />
        <Route
          path="/q3"
          element={<Q3 />}
        />


        {/* ================= 404 ================= */}

        <Route
          path="*"
          element={
            <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
              <div className="text-center">

                <h1 className="mb-4 text-6xl font-bold">
                  404
                </h1>

                <p className="mb-6 text-slate-400">
                  Page not found
                </p>

                <Link
                  to="/"
                  className="
                    inline-block rounded-full
                    bg-blue-600 px-6 py-3
                    font-semibold
                    transition
                    hover:bg-blue-500
                  "
                >
                  Back to Home
                </Link>

              </div>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}