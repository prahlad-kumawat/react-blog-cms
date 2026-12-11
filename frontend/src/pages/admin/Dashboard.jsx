import Sidebar from "../../components/admin/Sidebar";
import AdminHeader from "../../components/admin/AdminHeader";

function Dashboard() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <AdminHeader />

        <div className="dashboard-content">
          <h1>Dashboard Overview</h1>
          <p>Welcome to your Blog CMS admin panel.</p>

          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>Total Posts</h3>
              <h2>0</h2>
            </div>

            <div className="dashboard-card">
              <h3>Published Posts</h3>
              <h2>0</h2>
            </div>

            <div className="dashboard-card">
              <h3>Draft Posts</h3>
              <h2>0</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;