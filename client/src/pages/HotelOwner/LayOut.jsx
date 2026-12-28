import React from "react";
import NavBar from "../../components/HotelOwnerComponet/NavBar";
import SideBar from "../../components/HotelOwnerComponet/SideBar";
import { Outlet } from "react-router-dom";

const LayOut = () => {
  return (
    <div className="flex flex-col h-screen bg-[#faf9f6] overflow-hidden">
      {/* Navbar */}
      <NavBar />

      {/* Sidebar + Main Content */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <SideBar />

        {/* Dashboard Content */}
        <main className="flex-1 min-w-0 overflow-y-auto p-4 pt-8 md:px-10 md:pt-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default LayOut;
