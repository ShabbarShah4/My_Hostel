import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Rooms from "./pages/Rooms";
import Fees from "./pages/Fees";

const STORAGE_KEY = "hostel-management-data";

// Starter data shown the very first time the app runs.
// After that, everything is read from localStorage so it
// survives a refresh, and is shared by every page via props.
const seedData = {
  students: [
    { id: 1, name: "Ali Khan", room: "A101", contact: "0300-1234567", feeStatus: "Paid" },
    { id: 2, name: "Sara Ahmed", room: "A102", contact: "0301-2345678", feeStatus: "Unpaid" },
    { id: 3, name: "Bilal Hussain", room: "A103", contact: "0302-3456789", feeStatus: "Paid" },
  ],
  rooms: [
    { id: 1, number: "A101", capacity: 4, status: "Occupied" },
    { id: 2, number: "A102", capacity: 4, status: "Occupied" },
    { id: 3, number: "A103", capacity: 2, status: "Vacant" },
  ],
  fees: [
    { id: 1, student: "Ali Khan", amount: 15000, status: "Paid" },
    { id: 2, student: "Sara Ahmed", amount: 15000, status: "Unpaid" },
    { id: 3, student: "Bilal Hussain", amount: 15000, status: "Paid" },
  ],
};

function loadInitialData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        students: parsed.students ?? seedData.students,
        rooms: parsed.rooms ?? seedData.rooms,
        fees: parsed.fees ?? seedData.fees,
      };
    }
  } catch {
    // ignore corrupted storage and fall back to seed data
  }
  return seedData;
}

export default function App() {
  // All shared data now lives here, in the closest common parent
  // of Dashboard / Students / Rooms / Fees, and is passed down as props.
  const [initial] = useState(loadInitialData);
  const [students, setStudents] = useState(initial.students);
  const [rooms, setRooms] = useState(initial.rooms);
  const [fees, setFees] = useState(initial.fees);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ students, rooms, fees })
    );
  }, [students, rooms, fees]);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-950">
        <Sidebar />

        <div className="flex-1">
          <Navbar />

          <div className="p-6">
            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard students={students} rooms={rooms} fees={fees} />
                }
              />
              <Route
                path="/students"
                element={
                  <Students students={students} setStudents={setStudents} />
                }
              />
              <Route
                path="/rooms"
                element={<Rooms rooms={rooms} setRooms={setRooms} />}
              />
              <Route
                path="/fees"
                element={<Fees fees={fees} setFees={setFees} />}
              />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
