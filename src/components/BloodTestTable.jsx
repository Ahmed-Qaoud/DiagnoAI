import React, { useMemo, useState } from 'react';
import { ChevronUp, ChevronDown, Info, HelpCircle } from 'lucide-react';

const StatusBadge = React.memo(({ status }) => {
    const styles = {
        normal: "bg-success-500/10 text-success-500 border-success-500/20",
        high: "bg-red-500/10 text-red-500 border-red-500/20",
        low: "bg-amber-500/10 text-amber-500 border-amber-500/20"
    };

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${styles[status]}`}>
            {status.toUpperCase()}
        </span>
    );
});

const BloodTestTable = ({ data }) => {
    const [sortConfig, setSortConfig] = useState({ key: 'parameter', direction: 'asc' });

    const sortedData = useMemo(() => {
        let sortableItems = [...data];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [data, sortConfig]);

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (name) => {
        if (sortConfig.key !== name) return <div className="w-4 h-4" />;
        return sortConfig.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
    };

    return (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-navy-900 bg-white/50 dark:bg-navy-900/50 backdrop-blur-sm">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200 dark:border-navy-900 bg-slate-50/50 dark:bg-navy-950/50">
                        {['Parameter', 'Value', 'Unit', 'Reference Range', 'Status'].map((header) => {
                            const key = header.toLowerCase().replace(' ', '');
                            return (
                                <th
                                    key={header}
                                    onClick={() => requestSort(key === 'referencerange' ? 'range' : key)}
                                    className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-hospital-500 transition-colors"
                                >
                                    <div className="flex items-center space-x-2">
                                        <span>{header}</span>
                                        {getSortIcon(key === 'referencerange' ? 'range' : key)}
                                    </div>
                                </th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-900">
                    {sortedData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-navy-900/50 transition-colors group">
                            <td className="px-6 py-4 font-medium dark:text-white flex items-center space-x-2">
                                <span>{row.parameter}</span>
                                <HelpCircle size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
                            </td>
                            <td className="px-6 py-4 dark:text-slate-300 font-mono">
                                {row.value}
                            </td>
                            <td className="px-6 py-4 text-slate-500 text-sm">
                                {row.unit}
                            </td>
                            <td className="px-6 py-4 text-slate-500 text-sm italic">
                                {row.range}
                            </td>
                            <td className="px-6 py-4">
                                <StatusBadge status={row.status} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {sortedData.length === 0 && (
                <div className="py-20 text-center">
                    <HelpCircle className="mx-auto text-slate-300 mb-4" size={48} />
                    <h4 className="text-slate-500 dark:text-slate-400 font-medium">No diagnostic data found</h4>
                    <p className="text-sm text-slate-400 mt-1">Upload a report to see analyzed markers.</p>
                </div>
            )}
        </div>
    );
};

export default React.memo(BloodTestTable);
