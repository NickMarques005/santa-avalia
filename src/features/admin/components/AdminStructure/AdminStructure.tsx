import React from "react";
import { AdminSidebarProvider } from "../../contexts/AdminSidebarContext";
import AdminLayout from "./layout";

const AdminPageStructure: React.FC = () => {
  return (
    <AdminSidebarProvider>
      <AdminLayout />
    </AdminSidebarProvider>
  );
};

export default AdminPageStructure;