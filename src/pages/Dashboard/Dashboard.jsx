import "./Dashboard.css";

import Sidebar from "../../components/Sidebar/Sidebar";
import Topbar from "../../components/Topbar/Topbar";
import DashboardHome from "../../components/DashboardHome/DashboardHome";


function Dashboard() {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="dashboard-content">

        <Topbar />

        <main className="dashboard-main">

           <DashboardHome />
          

        </main>

      </div>

    </div>
  );
}

export default Dashboard;