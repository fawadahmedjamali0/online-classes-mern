// src/components/Sidebar.jsx
import React, { useState } from "react";
import { Layout, Menu } from "antd";
import {
  UserOutlined,
  BookOutlined,
  TeamOutlined,
  LogoutOutlined,
  DollarOutlined,
  DashboardOutlined,
  AppstoreAddOutlined,
  ReadOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";

const { Sider } = Layout;

const Sidebar = ({ collapsed, toggleCollapsed }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || "student";

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Role-based menu items
  const menuItems = [
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: <Link to="/dashboard">Dashboard</Link>,
    },
    ...(role === "instructor"
      ? [
          {
            key: "courses",
            icon: <BookOutlined />,
            label: <Link to="/instructor/manage-course">Manage Courses</Link>,
          },
          {
            key: "/instructor/create-course",
            icon: <AppstoreAddOutlined />,
            label: <Link to="/instructor/create-course">Create Course</Link>,
          },
          {
            key: "students",
            icon: <TeamOutlined />,
            label: <Link to="/instructor/manage-students">Manage Students</Link>,
          },
        ]
      : []),
    ...(role === "student"
      ? [
          {
            key: "/my-courses",
            icon: <ReadOutlined />,
            label: <Link to="/my-courses">My Courses</Link>,
          },
          {
            key: "/available-courses",
            icon: <BookOutlined />,
            label: <Link to="/available-courses">Browse Courses</Link>,
          },
        ]
      : []),
    ...(role === "admin"
      ? [
          {
            key: "manage-users",
            icon: <UserOutlined />,
            label: <Link to="/manage-users">Manage Users</Link>,
          },
          {
            key: "manage-courses",
            icon: <BookOutlined />,
            label: <Link to="/manage-courses">Manage Courses</Link>,
          },
          {
            key: "payments",
            icon: <DollarOutlined />,
            label: <Link to="/payments">Payments</Link>,
          },
        ]
      : []),
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: <span onClick={logout}>Logout</span>,
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={toggleCollapsed}
      breakpoint="lg"
      collapsedWidth="0"
      width={250}
      className="!bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0ea5e9]"
    >
      <div className="h-16 flex items-center justify-between px-4 text-white font-bold text-lg">
        {!collapsed && <span className="tracking-wide">E-Learning</span>}
        <button
          className="text-gray-300 hover:text-white transition md:hidden"
          onClick={toggleCollapsed}
        >
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </button>
      </div>
      <Menu
        theme="dark"
        mode="inline"
        items={menuItems}
        className="!bg-transparent mt-4"
      />
    </Sider>
  );
};

export default Sidebar;
