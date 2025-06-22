import Navbar from "@/components/shared/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      <div className="w-fulll px-4 mt-4">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
