import Navbar from "@/components/shared/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      <div className="px-8"> {/* pt-20 to prevent overlap with fixed Navbar */}
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
