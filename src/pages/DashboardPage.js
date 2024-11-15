import React from "react";

import Dashboard from "../components/dashboard/Dashboard";
export default function DashboardPage({
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
}) {
  return (
    <div>
      <Dashboard
        setBarOpen={setBarOpen}
        setSnackBarMessage={setSnackBarMessage}
        setSseverity={setSseverity}
      />
    </div>
  );
}
