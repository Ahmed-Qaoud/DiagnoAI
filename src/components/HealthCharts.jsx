import React, { useMemo } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Legend
} from 'recharts';
import { useTheme } from '../context/ThemeContext';

const CustomTooltip = ({ active, payload, label, darkMode }) => {
    if (active && payload && payload.length) {
        return (
            <div className={`p-4 rounded-xl border shadow-xl ${darkMode ? 'bg-navy-900 border-navy-800 text-white' : 'bg-white border-slate-100 text-slate-900'
                }`}>
                <p className="font-bold mb-1">{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} className="text-sm" style={{ color: entry.color }}>
                        {entry.name}: <span className="font-mono">{entry.value}</span>
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const HealthCharts = ({ data, parameter = "Hemoglobin" }) => {
    const { darkMode } = useTheme();

    // Mock historical data based on current data
    const chartData = useMemo(() => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        return months.map((month, idx) => ({
            name: month,
            value: (data?.find(d => d.parameter === parameter)?.value || 14) + (Math.random() * 2 - 1),
            reference: 15.5
        }));
    }, [data, parameter]);

    const colors = {
        primary: '#3b82f6',
        reference: darkMode ? '#1e293b' : '#e2e8f0',
        grid: darkMode ? '#1e293b' : '#f1f5f9',
        text: darkMode ? '#94a3b8' : '#64748b'
    };

    return (
        <div className="w-full h-[400px] glass-card p-6 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-lg font-bold dark:text-white">{parameter} Trends</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Biological data over the last 6 months</p>
                </div>
                <div className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-hospital-500" />
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Your Level</span>
                    </div>
                </div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={colors.primary} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={colors.primary} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke={colors.grid}
                    />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: colors.text, fontSize: 12 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: colors.text, fontSize: 12 }}
                        dx={-10}
                    />
                    <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
                    <Area
                        type="monotone"
                        dataKey="value"
                        name="Your Result"
                        stroke={colors.primary}
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                        animationDuration={1500}
                    />
                    <Line
                        type="monotone"
                        dataKey="reference"
                        name="Target Reference"
                        stroke={colors.reference}
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default React.memo(HealthCharts);
