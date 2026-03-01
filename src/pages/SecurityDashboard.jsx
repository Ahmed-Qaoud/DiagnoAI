import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Activity, Lock, Key, AlertTriangle } from 'lucide-react';
import SystemLogs from '../components/SystemLogs';
import { mockSystemAccounts, mockGroups } from '../data/mockSystemData';

const SecurityCard = ({ icon, title, value, status, color }) => (
    <div className="glass-card p-6 rounded-[32px] space-y-4">
        <div className={`p-4 rounded-2xl w-fit ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{title}</p>
            <div className="flex items-end justify-between mt-1">
                <h3 className="text-3xl font-black dark:text-white">{value}</h3>
                <span className="text-xs font-bold text-success-500">{status}</span>
            </div>
        </div>
    </div>
);

const SecurityDashboard = () => {
    return (
        <div className="py-20 px-4 max-w-7xl mx-auto space-y-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="inline-flex items-center space-x-2 text-hospital-500 font-bold uppercase tracking-widest text-xs">
                        <Shield size={14} />
                        <span>Security Operations Center</span>
                    </div>
                    <h1 className="text-4xl font-black dark:text-white">System Security Dashboard</h1>
                    <p className="text-slate-500 dark:text-slate-400">Monitoring user accounts, supplementary groups, and administrative permissions.</p>
                </div>
                <div className="bg-success-500/10 border border-success-500/20 rounded-2xl px-6 py-3 flex items-center space-x-3 text-success-600">
                    <Activity size={20} className="animate-pulse" />
                    <span className="font-bold">System Status: Protected</span>
                </div>
            </header>

            {/* Summary Stats */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <SecurityCard
                    icon={<Users />}
                    title="Active Users"
                    value={mockSystemAccounts.filter(a => a.status === 'Active').length}
                    status="+1 today"
                    color="bg-hospital-500/10 text-hospital-500"
                />
                <SecurityCard
                    icon={<Lock />}
                    title="Locked Accounts"
                    value={mockSystemAccounts.filter(a => a.status === 'Locked').length}
                    status="Action Required"
                    color="bg-red-500/10 text-red-500"
                />
                <SecurityCard
                    icon={<Key />}
                    title="Groups Managed"
                    value={mockGroups.length}
                    status="Updated"
                    color="bg-purple-500/10 text-purple-500"
                />
                <SecurityCard
                    icon={<AlertTriangle />}
                    title="Failed Attempts"
                    value="0"
                    status="All Clear"
                    color="bg-amber-500/10 text-amber-500"
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                {/* User Accounts Mini-Table */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass-card p-8 rounded-[40px] space-y-8 h-full">
                        <h3 className="text-xl font-bold dark:text-white">Managed Accounts</h3>
                        <div className="space-y-6">
                            {mockSystemAccounts.map((account, idx) => (
                                <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/50 border border-transparent hover:border-hospital-200 dark:hover:border-navy-800 transition-all">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-navy-950 flex items-center justify-center font-bold text-hospital-500 shadow-sm">
                                            {account.username[0].toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm dark:text-white">{account.fullname}</p>
                                            <p className="text-xs text-slate-500">@{account.username}</p>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${account.status === 'Active' ? 'bg-success-500/10 text-success-600' : 'bg-red-500/10 text-red-600'
                                        }`}>
                                        {account.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="pt-4 border-t border-slate-100 dark:border-navy-900">
                            <div className="space-y-4">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Groups</p>
                                <div className="flex flex-wrap gap-2">
                                    {mockGroups.map((g, i) => (
                                        <span key={i} className="px-3 py-1 bg-white dark:bg-navy-950 rounded-lg text-xs font-medium dark:text-slate-400 border border-slate-100 dark:border-navy-900">
                                            {g.groupName} ({g.groupId})
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Audit Logs */}
                <div className="lg:col-span-2">
                    <SystemLogs />
                </div>
            </div>
        </div>
    );
};

export default SecurityDashboard;
