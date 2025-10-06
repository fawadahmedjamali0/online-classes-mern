// src/components/DashboardLayout.jsx
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { Avatar, Dropdown } from "antd";
import { LogoutOutlined, SettingOutlined, UserOutlined } from "@ant-design/icons";

const DashboardLayout = ({ children, user }) => {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapsed = () => setCollapsed(!collapsed);

  const menu = (
    <div className="bg-white dark:bg-gray-800 rounded shadow-md p-2 w-40">
      <a className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
        <UserOutlined /> Profile
      </a>
      <a className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
        <SettingOutlined /> Settings
      </a>
      <a className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded">
        <LogoutOutlined /> Logout
      </a>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar collapsed={collapsed} toggleCollapsed={toggleCollapsed} />

      <div className="flex-1 flex flex-col overflow-auto">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow-md px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
            Welcome, {user?.name || "User"} 👋
          </h1>
          <Dropdown overlay={menu} placement="bottomRight" trigger={["click"]}>
            <Avatar
              size="large"
              src={user?.avatar}
              className="cursor-pointer border border-gray-300"
            >
              {user?.name?.charAt(0).toUpperCase()}
            </Avatar>
          </Dropdown>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
