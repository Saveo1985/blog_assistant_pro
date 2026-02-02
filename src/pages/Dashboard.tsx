import React, { useEffect, useState } from 'react';
import { collection, getCountFromServer, query, where } from 'firebase/firestore';
import { db, APP_ID } from '../lib/firebase';
import { Activity, CheckSquare, FileText, Zap } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const [stats, setStats] = useState({ tasks: 0, blogs: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // 1. Count Active Tasks
                const tasksColl = collection(db, `apps/${APP_ID}/tasks`);
                const qTasks = query(tasksColl, where('status', '!=', 'done'));
                const tasksSnapshot = await getCountFromServer(qTasks);

                // 2. Count Total Blogs
                const blogsColl = collection(db, `apps/${APP_ID}/blogs`);
                const blogsSnapshot = await getCountFromServer(blogsColl);

                setStats({
                    tasks: tasksSnapshot.data().count,
                    blogs: blogsSnapshot.data().count
                });
            } catch (error) {
                console.error("Dashboard Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const StatCard = ({ title, value, icon: Icon, color }: any) => (
        <div className="bg-brand-surface p-6 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
            <div className={`p-3 rounded-full ${color} bg-opacity-10 text-black`}>
                <Icon size={24} />
            </div>
            <div>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">{title}</p>
                <h3 className="text-3xl font-serif text-gray-900">{loading ? '-' : value}</h3>
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-serif text-gray-900">Mission Control</h1>
                <p className="text-gray-500 mt-1">System status and overview.</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Active Tasks" value={stats.tasks} icon={CheckSquare} color="bg-brand-primary" />
                <StatCard title="Blogs in Library" value={stats.blogs} icon={FileText} color="bg-blue-400" />
                <StatCard title="System Status" value="Online" icon={Activity} color="bg-green-500" />
            </div>

            {/* Quick Actions / Recent Activity Placeholder */}
            <div className="bg-brand-surface p-8 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
                    <Zap size={20} className="text-brand-primary" />
                    Quick Actions
                </h3>
                <div className="flex gap-4">
                    <a href="/generator" className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors text-sm font-medium">
                        Launch AI Generator
                    </a>
                    <a href="/tasks" className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors text-sm font-medium">
                        Manage Tasks
                    </a>
                </div>
            </div>
        </div>
    );
};
