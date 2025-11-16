
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-primary">Painel do Administrador</h1>
        <NavLink to="/dashboard" className="text-sm text-accent hover:underline">Voltar ao Dashboard</NavLink>
      </div>
      
      <nav className="mt-6 flex space-x-4 border-b pb-2">
        <NavLink to="/admin/users" className={navLinkClasses}>Usuários</NavLink>
        <NavLink to="/admin/reports" className={navLinkClasses}>Relatórios</NavLink>
      </nav>

      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
