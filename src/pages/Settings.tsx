import React from 'react';
import { Shield, Cpu } from 'lucide-react';
import { APP_ID } from '../lib/firebase';

export const Settings: React.FC = () => {
    return (
        <div className="max-w-2xl">
            <h1 className="text-3xl font-serif text-gray-900 mb-6">System Configuration</h1>

            <div className="bg-brand-surface rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="font-medium text-lg flex items-center gap-2">
                        <Shield size={18} className="text-brand-primary" />
                        App Identity
                    </h2>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase">App ID</label>
                        <div className="font-mono text-sm bg-gray-50 p-2 rounded mt-1 border border-gray-200 select-all">
                            {APP_ID}
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase">Version</label>
                        <div className="text-gray-800 mt-1">1.0.0 (Stable)</div>
                    </div>
                </div>
            </div>

            <div className="mt-6 bg-brand-surface rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="font-medium text-lg flex items-center gap-2">
                        <Cpu size={18} className="text-brand-primary" />
                        AI Engine
                    </h2>
                </div>
                <div className="p-6">
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-600">Standard Model</span>
                        <span className="font-mono text-sm">gemini-3-flash-preview</span>
                    </div>
                    <div className="flex items-center justify-between py-2 pt-3">
                        <span className="text-gray-600">Reasoning Model</span>
                        <span className="font-mono text-sm">gemini-3-pro-preview</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
