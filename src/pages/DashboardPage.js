import React from "react";

import Dashboard from "../components/Dashboard/Dashboard.js";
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
