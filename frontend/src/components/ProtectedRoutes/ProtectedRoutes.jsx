/* eslint-disable no-unused-vars */
import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

function ProtectedRoutes() {

  const { isAuthenticated } = useSelector((state) => state.auth);

  if(!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />;
}

export default ProtectedRoutes;
