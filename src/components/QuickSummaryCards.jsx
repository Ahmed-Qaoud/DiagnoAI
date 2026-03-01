import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Calendar, FileText } from 'lucide-react';

const SummaryCard = ({ icon, title, value, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="glass-card p-6 rounded-3xl space-y-3"
    >
        <div className={`p-3 rounded-2xl w-fit ${color}`}>
            {icon}
        </div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-bold dark:text-white">{value}</p>
    </motion.div>
);

const QuickSummaryCards = ({ report }) => {
    if (!report) return null;

    const abnormals = report.results.filter(r => r.status !== 'normal').length;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SummaryCard
                icon={<FileText size={24} />}
                title="Total Markers"
                value={report.results.length}
                color="bg-hospital-500/10 text-hospital-500"
                delay={0.1}
            />
            <SummaryCard
                icon={<AlertTriangle size={24} />}
                title="Abnormalities"
                value={abnormals}
                color="bg-red-500/10 text-red-500"
                delay={0.2}
            />
            <SummaryCard
                icon={<Calendar size={24} />}
                title="Report Date"
                value={report.date}
                color="bg-purple-500/10 text-purple-500"
                delay={0.3}
            />
            <SummaryCard
                icon={<Activity size={24} />}
                title="Status"
                value={abnormals > 0 ? "Requires Review" : "Healthy"}
                color={abnormals > 0 ? "bg-amber-500/10 text-amber-500" : "bg-success-500/10 text-success-500"}
                delay={0.4}
            />
        </div>
    );
};

export default QuickSummaryCards;
