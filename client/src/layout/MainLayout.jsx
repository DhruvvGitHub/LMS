import Navbar from "@/components/shared/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="w-full flex-1 p-4 flex flex-col">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
