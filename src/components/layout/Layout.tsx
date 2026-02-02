import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const Layout: React.FC = () => {
    const location = useLocation();

    // Simple logic to determine header title based on path
    const getTitle = () => {
        const path = location.pathname;
        if (path === '/') return 'Dashboard';
        if (path.includes('tasks')) return 'Task Manager';
        if (path.includes('settings')) return 'Settings';
        return 'Application';
    };

    return (
        <div className="min-h-screen bg-brand-light flex">
            {/* Fixed Sidebar */}
            <Sidebar />

            <div className="flex-1 ml-64 flex flex-col min-h-screen">
                {/* Fixed Header */}
                <Header title={getTitle()} />

                {/* Scrollable Main Content */}
                <main className="flex-1 mt-16 p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};
