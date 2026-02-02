import React from 'react';
import { User, Bell } from 'lucide-react';

interface HeaderProps {
    title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = "Overview" }) => {
    return (
        <header className="fixed top-0 right-0 left-64 h-16 bg-brand-dark border-b border-gray-800 z-30 flex items-center justify-between px-8">
            {/* Page Title */}
            <h2 className="text-2xl font-serif text-white tracking-wide">
                {title}
            </h2>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-400 hover:text-brand-primary transition-colors">
                    <Bell className="w-5 h-5" />
                </button>
                <div className="h-8 w-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-brand-primary">
                    <User className="w-4 h-4" />
                </div>
            </div>
        </header>
    );
};
