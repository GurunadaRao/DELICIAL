import { lazy, Suspense } from "react";
import SidebarComponent from "../components/sidebar-component";
import LoadingPage from "../components/LoadingPage";

const AdminDashboard = lazy(() => import("./Admin"));

function Dashboard() {
  return (
    <SidebarComponent>
      <Suspense fallback={<LoadingPage />}>
        <AdminDashboard />
      </Suspense>
    </SidebarComponent>
  );
}

export default Dashboard;
