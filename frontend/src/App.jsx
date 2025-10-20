// src/App.jsx
import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import api from "./api";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);

  // โหลด user จาก token ตอน app เริ่มทำงาน
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api.get("/api/user")
        .then(res => setUser(res.data))
        .catch(() => setUser(null));
    }
  }, []);

  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <main>
        <Outlet context={{ user, setUser }} />
      </main>
    </>
  );
}

export default App;
