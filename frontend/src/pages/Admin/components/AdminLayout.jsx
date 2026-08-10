import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-[#070C14]">

      <Sidebar />

      <div className="ml-72 min-h-screen">

        <Topbar />

        <main className="p-8">

          <Outlet />

        </main>

      </div>

    </div>
  );
};

export default AdminLayout;