import { lazy, Suspense } from "react";
import { useParams } from "react-router-dom";
import SidebarComponent from "../components/sidebar-component";
import LoadingPage from "../components/LoadingPage";

const AdminDashboard = lazy(() => import("./Admin"));
const AdminSectionPage = lazy(() => import("./admin/AdminSectionPage"));

function Dashboard() {
  const { section } = useParams();

  return (
    <SidebarComponent>
      <Suspense fallback={<LoadingPage />}>
        {section ? <AdminSectionPage section={section} /> : <AdminDashboard />}
      </Suspense>
    </SidebarComponent>
  );
}

export default Dashboard;
