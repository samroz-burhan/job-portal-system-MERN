/* eslint-disable no-unused-vars */
import React from 'react'
import { useSelector } from "react-redux"

function StudentDashboard() {

  const { user } = useSelector((state) => state.auth);

  return (
    <div>
      
    </div>
  )
}

export default StudentDashboard