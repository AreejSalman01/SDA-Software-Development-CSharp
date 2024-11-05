import React from "react";
import CircularProgress from "@mui/material/CircularProgress";

import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  isAuthenticate,
  userDataLoading,
  element,
  userProfile,
  checkAdmin,
}) {
  if (userDataLoading)
    return (
      <div className="load">
        <CircularProgress disableShrink />
      </div>
    );

  if (checkAdmin) {
    return isAuthenticate && userProfile.role === "Admin" ? (
      element
    ) : (
      <Navigate to="/" />
    );
  }

  return isAuthenticate ? element : <Navigate to="/login" />;
}
