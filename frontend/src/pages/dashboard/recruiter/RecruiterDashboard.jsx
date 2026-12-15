/* eslint-disable no-unused-vars */
import React from 'react'
import { useSelector } from "react-redux"

function RecruiterDashboard() {

  const { user } = useSelector((state) => state.auth);

  return (
    <div>RecruiterDashboard {user.fullName}</div>
  )
}

export default RecruiterDashboard