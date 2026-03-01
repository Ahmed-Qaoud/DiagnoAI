import { motion } from 'framer-motion';

export const TableSkeleton = () => (
    <div className="w-full space-y-4 animate-pulse">
        <div className="h-12 bg-slate-100 dark:bg-navy-900 rounded-t-2xl w-full" />
        {[...Array(5)].map((_, i) => (
            <div key={i} className="flex space-x-4 px-6 py-4">
                <div className="h-4 bg-slate-100 dark:bg-navy-900 rounded w-1/4" />
                <div className="h-4 bg-slate-100 dark:bg-navy-900 rounded w-1/4" />
                <div className="h-4 bg-slate-100 dark:bg-navy-900 rounded w-1/4" />
                <div className="h-4 bg-slate-100 dark:bg-navy-900 rounded w-1/4" />
            </div>
        ))}
    </div>
);

export const ChartSkeleton = () => (
    <div className="w-full h-[400px] glass-card p-6 rounded-3xl animate-pulse space-y-6">
        <div className="flex justify-between">
            <div className="space-y-2">
                <div className="h-6 bg-slate-100 dark:bg-navy-800 rounded w-32" />
                <div className="h-4 bg-slate-100 dark:bg-navy-800 rounded w-48" />
            </div>
            <div className="h-8 bg-slate-100 dark:bg-navy-800 rounded-full w-24" />
        </div>
        <div className="flex-grow bg-slate-50 dark:bg-navy-800/50 rounded-2xl h-[280px]" />
    </div>
);

export const SummarySkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
        {[...Array(4)].map((_, i) => (
            <div key={i} className="glass-card p-6 rounded-3xl h-32 space-y-4">
                <div className="h-10 w-10 bg-slate-100 dark:bg-navy-900 rounded-2xl" />
                <div className="h-4 bg-slate-100 dark:bg-navy-900 rounded w-20" />
            </div>
        ))}
    </div>
);
