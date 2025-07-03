import Navbar from "@/components/shared/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 overflow-y-auto px-4 pb-8">
        <Outlet />
      </div>
    </div>
  );
};


export default MainLayout;
