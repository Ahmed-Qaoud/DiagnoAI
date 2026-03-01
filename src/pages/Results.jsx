import { motion } from 'framer-motion';
import { useReports } from '../context/ReportContext';
import BloodTestTable from '../components/BloodTestTable';
import HealthCharts from '../components/HealthCharts';
import QuickSummaryCards from '../components/QuickSummaryCards';
import { Brain, Download, Share2, Printer, AlertCircle, Activity, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TableSkeleton, ChartSkeleton, SummarySkeleton } from '../components/SkeletonLoader';

const Results = () => {
    const { currentReport, reports, isProcessing } = useReports();
    const report = currentReport || reports[0];

    const handlePrint = () => {
        window.print();
    };

    const handleExport = () => {
        // Modern browsers handle "Export to PDF" via the print dialog perfectly.
        // This keeps the bundle small and leverages the high-quality browser rendering engine.
        window.print();
    };

    if (isProcessing) {
        return (
            <div className="py-12 px-4 max-w-7xl mx-auto space-y-12">
                <div className="h-12 bg-slate-100 dark:bg-navy-900 rounded-xl w-64 animate-pulse" />
                <SummarySkeleton />
                <div className="grid lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-10">
                        <ChartSkeleton />
                        <TableSkeleton />
                    </div>
                    <div className="glass-card h-[500px] animate-pulse rounded-[40px]" />
                </div>
            </div>
        );
    }

    if (!report) {
        return (
            <div className="py-32 px-4 text-center space-y-8 max-w-2xl mx-auto">
                <div className="w-24 h-24 bg-slate-100 dark:bg-navy-900 rounded-full flex items-center justify-center mx-auto text-slate-300">
                    <Activity size={48} />
                </div>
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold dark:text-white">No active report found</h1>
                    <p className="text-slate-500 dark:text-slate-400">Please upload a blood test report or enter data manually to see your diagnostic results.</p>
                </div>
                <Link
                    to="/upload"
                    className="inline-block bg-hospital-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-hospital-600 transition-colors"
                >
                    Return to Upload
                </Link>
            </div>
        );
    }

    return (
        <div className="py-12 px-4 max-w-7xl mx-auto space-y-12">
            {/* Header Actions */}
            <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-100 dark:border-navy-900">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold dark:text-white">Analysis Results</h1>
                    <p className="text-slate-500 dark:text-slate-400">Detailed diagnostic dashboard for your medical markers.</p>
                </div>
                <div className="flex space-x-3 no-print">
                    <button
                        onClick={handlePrint}
                        className="flex items-center space-x-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-navy-800 dark:text-white hover:bg-slate-50 dark:hover:bg-navy-900 transition-all font-medium"
                    >
                        <Printer size={18} />
                        <span>Print Report</span>
                    </button>
                    <button
                        onClick={handleExport}
                        className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-hospital-500 text-white hover:bg-hospital-600 shadow-lg shadow-hospital-500/20 transition-all font-medium"
                    >
                        <Download size={18} />
                        <span>Export PDF</span>
                    </button>
                </div>
            </section>

            {/* Summary Metrics */}
            <QuickSummaryCards report={report} />

            {/* Main Analysis Grid */}
            <div className="grid lg:grid-cols-3 gap-10">
                {/* Left Column - Diagnostic Visualization */}
                <div className="lg:col-span-2 space-y-10">
                    <section className="space-y-6">
                        <div className="flex items-center space-x-2 mb-2">
                            <Activity className="text-hospital-500" size={24} />
                            <h2 className="text-2xl font-bold dark:text-white">Visual Trend Analysis</h2>
                        </div>
                        <HealthCharts data={report.results} parameter="Hemoglobin" />
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                                <Activity className="text-hospital-500" size={24} />
                                <h2 className="text-2xl font-bold dark:text-white">Detailed Markers</h2>
                            </div>
                        </div>
                        <BloodTestTable data={report.results} />
                    </section>
                </div>

                {/* Right Column - AI Insights & Action Items */}
                <div className="space-y-10">
                    {/* AI Insights Card */}
                    <section className="bg-gradient-to-br from-hospital-500 to-hospital-700 p-8 rounded-[40px] text-white space-y-6 shadow-2xl shadow-hospital-500/30">
                        <div className="flex items-center space-x-3">
                            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                                <Brain size={24} />
                            </div>
                            <h3 className="text-xl font-bold">AI Health Summary</h3>
                        </div>
                        <p className="leading-relaxed opacity-90 text-lg">
                            {report.aiInsight}
                        </p>

                        {report.ontology?.suggested_specialty && (
                            <div className="pt-4 border-t border-white/20">
                                <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">Recommended Specialty</p>
                                <p className="font-bold text-amber-300">{report.ontology.suggested_specialty.name}</p>
                                <p className="text-xs opacity-80 mt-1">{report.ontology.suggested_specialty.reason}</p>
                            </div>
                        )}

                        {report.ontology?.red_flags && report.ontology.red_flags.length > 0 && (
                            <div className="pt-4 border-t border-white/20">
                                <div className="flex items-center space-x-2 text-red-300 mb-2">
                                    <AlertCircle size={16} />
                                    <span className="text-xs font-bold uppercase tracking-widest">Urgent Red Flags</span>
                                </div>
                                <ul className="text-xs space-y-1 opacity-90 font-medium">
                                    {report.ontology.red_flags.map((flag, i) => (
                                        <li key={i}>• {flag}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </section>

                    {/* Confirmatory Tests & Action Items */}
                    <section className="glass-card p-8 rounded-3xl space-y-6">
                        <h3 className="text-xl font-bold dark:text-white">Recommended Next Steps</h3>
                        <div className="space-y-6">
                            {report.ontology?.confirmatory_tests?.length > 0 ? (
                                <div className="space-y-4">
                                    <p className="text-sm font-bold text-slate-400 uppercase tracking-tight">Confirmatory Tests</p>
                                    <ul className="space-y-4">
                                        {report.ontology.confirmatory_tests.map((test, idx) => (
                                            <li key={idx} className="flex space-x-4">
                                                <div className="p-2 bg-hospital-50 dark:bg-navy-950 rounded-xl h-fit">
                                                    <Activity className="text-hospital-500" size={18} />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold dark:text-white text-sm">{test.test}</h4>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{test.reason}</p>
                                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase mt-2 inline-block ${test.priority === 1 ? 'bg-red-100 text-red-600' :
                                                        test.priority === 2 ? 'bg-amber-100 text-amber-600' :
                                                            'bg-slate-100 text-slate-600'
                                                        }`}>
                                                        Priority {test.priority}
                                                    </span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <ul className="space-y-6">
                                    {[
                                        { title: "Consult Physician", desc: "Schedule a follow-up to discuss markers out of range.", icon: <Users className="text-hospital-500" /> },
                                        { title: "Regular Checkup", desc: "Keep monitoring your levels every 3-6 months.", icon: <Calendar className="text-purple-500" /> }
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex space-x-4">
                                            <div className="p-2 bg-slate-50 dark:bg-navy-950 rounded-xl h-fit">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <h4 className="font-bold dark:text-white text-sm">{item.title}</h4>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.desc}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </section>

                    {/* Medical Disclaimer */}
                    <p className="text-[10px] text-slate-400 dark:text-slate-600 text-center leading-relaxed italic">
                        Disclaimer: This analysis is generated by DiagnoAI for educational purposes and does not constitute medical advice. Always consult with a qualified healthcare professional.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Results;
