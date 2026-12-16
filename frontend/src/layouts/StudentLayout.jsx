import { Outlet } from "react-router-dom";
import StudentNavbar from "../components/dashboard/StudentNavbar";
import StudentSidebar from "../components/dashboard/StudentSidebar";

function StudentLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <StudentSidebar />

      <main className="flex-1">
        <StudentNavbar />

        <Outlet />
      </main>
    </div>
  );
}

export default StudentLayout;