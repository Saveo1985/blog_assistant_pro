import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Settings, Sparkles, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Tasks', path: '/tasks', icon: CheckSquare }, // Mandatory Task Module
    { label: 'AI Writer', path: '/generator', icon: Sparkles },
    { label: 'Library', path: '/library', icon: BookOpen },
    { label: 'Settings', path: '/settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-brand-dark border-r border-gray-800 text-white flex flex-col">
            {/* TOP AREA: Logo & Brand */}
            <div className="h-16 flex items-center px-6 border-b border-gray-800">
                {/* Placeholder for Logo - You can add an <img> here later */}
                <div className="w-8 h-8 bg-brand-primary rounded-sm mr-3 flex items-center justify-center text-black font-bold text-xs">2H</div>
                <h1 className="font-serif text-xl text-brand-primary tracking-wide">
                    Blog Assist
                </h1>
            </div>

            {/* MIDDLE AREA: Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            clsx(
                                "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 group",
                                isActive
                                    ? "bg-gray-800 text-brand-primary"
                                    : "text-gray-400 hover:text-brand-primary hover:bg-gray-900"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5 mr-3" />
                        <span className="font-sans">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* BOTTOM AREA: System Status */}
            <div className="p-4 border-t border-gray-800">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs text-gray-500 font-sans uppercase tracking-wider">
                        System Online
                    </span>
                </div>
            </div>
        </aside>
    );
};
