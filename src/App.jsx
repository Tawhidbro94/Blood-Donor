import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import Layout from "@/components/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import Auth from "@/pages/Auth";
import FindDonor from "@/pages/FindDonor";
import Home from "@/pages/Home";
import RegisterDonor from "@/pages/RegisterDonor";

const KEY = "blood-donors";

function loadDonors() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export default function App() {
  // Donors live here because Home, Register and Find all use them
  const [donors, setDonors] = useState(loadDonors);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(donors));
  }, [donors]);

  function addDonor(donor) {
    setDonors((prev) => [...prev, { ...donor, id: crypto.randomUUID() }]);
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home donors={donors} />} />
        <Route path="find" element={<FindDonor donors={donors} />} />
        <Route path="auth" element={<Auth />} />
        <Route element={<ProtectedRoute />}>
          <Route path="register" element={<RegisterDonor onAdd={addDonor} />} />
        </Route>
        <Route path="*" element={<p>Page not found</p>} />
      </Route>
    </Routes>
  );
}
