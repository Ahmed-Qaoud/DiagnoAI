import React from 'react';
import { Shield, UserPlus, Lock, Key, Settings, FileCode, CheckCircle2, Clock } from 'lucide-react';
import { mockAuditLogs } from '../data/mockSystemData';

const ActionIcon = ({ action }) => {
    switch (action) {
        case 'USER_CREATED': return <UserPlus size={18} className="text-hospital-500" />;
        case 'ACCOUNT_LOCKED': return <Lock size={18} className="text-red-500" />;
        case 'PWD_CHANGED':
        case 'PWD_EXPIRY_SET': return <Key size={18} className="text-amber-500" />;
        case 'GROUP_CREATED':
        case 'USER_MODIFIED': return <Settings size={18} className="text-purple-500" />;
        case 'DIR_CREATED':
        case 'PERM_CHANGED':
        case 'UMASK_MODIFIED': return <FileCode size={18} className="text-hospital-500" />;
        default: return <Shield size={18} className="text-slate-400" />;
    }
};

const SystemLogs = () => {
    return (
        <div className="glass-card rounded-[32px] overflow-hidden border-slate-100 dark:border-navy-900">
            <div className="p-8 border-b border-slate-100 dark:border-navy-900 flex justify-between items-center bg-slate-50/50 dark:bg-navy-900/50">
                <div className="space-y-1">
                    <h3 className="text-xl font-bold dark:text-white">Security & System Logs</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Audit trail of recent administrative and permission changes.</p>
                </div>
                <div className="flex items-center space-x-2 text-success-600 bg-success-50 dark:bg-success-900/10 px-4 py-2 rounded-xl text-sm font-bold">
                    <CheckCircle2 size={16} />
                    <span>System Secure</span>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/30 dark:bg-navy-900/30">
                            <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Timestamp</th>
                            <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Action</th>
                            <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Target</th>
                            <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Details</th>
                            <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-navy-900">
                        {mockAuditLogs.map((log) => (
                            <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-navy-900/20 transition-colors">
                                <td className="px-8 py-5 whitespace-nowrap">
                                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 font-mono text-xs">
                                        <Clock size={14} />
                                        <span>{log.time}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-white dark:bg-navy-950 rounded-lg shadow-sm">
                                            <ActionIcon action={log.action} />
                                        </div>
                                        <span className="font-bold text-sm dark:text-slate-200">{log.action.replace('_', ' ')}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5">
                                    <span className="px-3 py-1 bg-slate-100 dark:bg-navy-800 rounded-lg text-xs font-mono dark:text-slate-300">
                                        {log.target}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-sm text-slate-600 dark:text-slate-400 max-w-xs truncate">
                                    {log.details}
                                </td>
                                <td className="px-8 py-5">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-400">
                                        {log.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SystemLogs;
