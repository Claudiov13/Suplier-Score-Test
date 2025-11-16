
import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Sidebar: React.FC<{ isOpen: boolean }> = ({ isOpen }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `flex items-center px-4 py-2 mt-2 text-gray-100 transition-colors duration-200 transform rounded-md hover:bg-gray-700 ${isActive ? 'bg-gray-700' : ''}`;

    return (
        <aside className={`fixed inset-y-0 left-0 z-30 w-64 px-4 py-6 overflow-y-auto bg-secondary transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
            <h2 className="text-3xl font-semibold text-center text-white">ESG</h2>
            <nav className="mt-10">
                <NavLink to="/dashboard" end className={navLinkClasses}>
                    <span className="mx-4 font-medium">Visão Geral</span>
                </NavLink>
                <NavLink to="/dashboard/generate-report" className={navLinkClasses}>
                    <span className="mx-4 font-medium">Gerar Relatório</span>
                </NavLink>
                <NavLink to="/dashboard/history" className={navLinkClasses}>
                    <span className="mx-4 font-medium">Histórico</span>
                </NavLink>
                <NavLink to="/dashboard/billing" className={navLinkClasses}>
                    <span className="mx-4 font-medium">Assinatura</span>
                </NavLink>
                {user?.is_admin && (
                    <NavLink to="/admin" className={navLinkClasses}>
                        <span className="mx-4 font-medium">Painel Admin</span>
                    </NavLink>
                )}
            </nav>
            <div className="absolute bottom-0 w-full left-0 px-4 mb-4">
                 <button onClick={handleLogout} className="flex items-center px-4 py-2 mt-2 w-full text-left text-gray-100 transition-colors duration-200 transform rounded-md hover:bg-gray-700">
                    <span className="mx-4 font-medium">Sair</span>
                </button>
            </div>
        </aside>
    );
};

const Header: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
    const { user } = useAuth();
    return (
        <header className="flex items-center justify-between px-6 py-4 bg-surface border-b">
            <div className="flex items-center">
                <button onClick={onMenuClick} className="text-gray-500 focus:outline-none md:hidden">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 6H20M4 12H20M4 18H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>
            <div className="flex items-center">
                <div className="relative">
                    <span className="font-medium">{user?.name}</span>
                </div>
            </div>
        </header>
    );
};


const DashboardLayout: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-background">
            <Sidebar isOpen={sidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background">
                    <div className="container mx-auto px-6 py-8">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
